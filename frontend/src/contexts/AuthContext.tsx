import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import {
  LoginDto,
  RefreshTokenDto,
  ResponseAuthDto,
  ResponseUserDto,
  RegisterDto,
} from "../dtos/authDtos";
import useDto from "../utils/useDto";
import useAsync from "../utils/useAsyncHook";

interface AuthContextProps {
  user: ResponseUserDto | null;
  accessToken: string | null;
  apiRequest: <T = void, B extends object = object>(
    path: string,
    method: "GET" | "POST" | "PUT" | "DELETE",
    dtoClass?: new () => B,
    body?: B
  ) => Promise<T>;
  setUser: (user: ResponseUserDto | null) => void;
  setAccessToken: (token: string | null) => void;

  loginExecute: (email: string, password: string) => Promise<void>;
  loginLoading: boolean;
  loginError: ApiError | null;

  registerExecute: (email: string, password: string) => Promise<void>;
  registerLoading: boolean;
  registerError: ApiError | null;

  logoutExecute: () => Promise<void>;
  logoutLoading: boolean;
  logoutError: ApiError | null;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

class ApiError {
  status: number;
  code: string;
  message: string;
  details?: {
    property: string;
    constraints: { [type: string]: string } | undefined;
  }[];

  constructor(
    status: number,
    code: string,
    message: string,
    details?: {
      property: string;
      constraints: { [type: string]: string } | undefined;
    }[]
  ) {
    this.status = status;
    this.code = code;
    this.message = message;
    this.details = details;
  }
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<ResponseUserDto | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const apiRequest = async <T = void, B extends object = object>(
    path: string,
    method: "GET" | "POST" | "PUT" | "DELETE",
    dtoClass?: new () => B,
    body?: B,
    retry = true
  ): Promise<T> => {
    const url = `${import.meta.env.VITE_API_URL}${path}`;

    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    };

    const validatedBody =
      dtoClass && body ? await useDto(dtoClass, body) : undefined;

    const finalOptions: RequestInit = {
      method: method,
      headers,
      body: validatedBody ? JSON.stringify(validatedBody) : undefined,
    };

    const response = await fetch(url, finalOptions);

    if (!response.ok) {
      const data = await response.json();

      if (data.code === "UNAUTHORIZED" && retry) {
        await refreshTokenPair();
        return apiRequest(path, method, dtoClass, body, false);
      }

      throw new ApiError(
        response.status,
        data.code,
        data.message,
        data.details
      );
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  };

  const refreshTokenPair = async () => {
    try {
      const response = await apiRequest<ResponseAuthDto>(
        "/auth/refresh",
        "POST",
        RefreshTokenDto,
        { refreshToken: localStorage.getItem("refreshToken") },
        false
      );

      setAccessToken(response.accessToken);
      localStorage.setItem("refreshToken", response.refreshToken);
      setUser(response.user);
    } catch (error) {
      if (error instanceof ApiError && error.code === "UNAUTHORIZED") {
        setAccessToken(null);
        setUser(null);
        localStorage.removeItem("refreshToken");
      }
    }
  };

  const {
    execute: loginExecute,
    loading: loginLoading,
    error: loginError,
  } = useAsync(async (email: string, password: string) => {
    const response = await apiRequest<ResponseAuthDto>(
      "/auth/login",
      "POST",
      LoginDto,
      { email, password }
    );

    setAccessToken(response.accessToken);
    localStorage.setItem("refreshToken", response.refreshToken);
    setUser(response.user);
  }, "Logged in successfully.");

  const {
    execute: registerExecute,
    loading: registerLoading,
    error: registerError,
  } = useAsync(async (email: string, password: string) => {
    const response = await apiRequest<ResponseAuthDto>(
      "/auth/register",
      "POST",
      RegisterDto,
      { email, password }
    );

    setAccessToken(response.accessToken);
    localStorage.setItem("refreshToken", response.refreshToken);
    setUser(response.user);
  }, "Registration was successful.");

  const {
    execute: logoutExecute,
    loading: logoutLoading,
    error: logoutError,
  } = useAsync(async () => {
    await apiRequest("/auth/logout", "POST", RefreshTokenDto, {
      refreshToken: localStorage.getItem("refreshToken"),
    });
    setAccessToken(null);
    setUser(null);
    localStorage.removeItem("refreshToken");
  }, "Logged out successfully.");

  useEffect(() => {
    if (localStorage.getItem("refreshToken")) {
      refreshTokenPair();
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        apiRequest,
        setUser,
        setAccessToken,

        loginExecute,
        loginLoading,
        loginError,

        registerExecute,
        registerLoading,
        registerError,

        logoutExecute,
        logoutLoading,
        logoutError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextProps => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
