import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useRef,
} from "react";
import {
  LoginDto,
  RefreshTokenDto,
  ResponseAuthDto,
  ResponseUserDto,
  RegisterDto,
  UpdatePasswordDto,
  UpdateEmailDto,
  CreateCheckoutSessionDto,
  CreateCheckoutSessionResponseDto,
  CreatePortalSessionResponseDto,
} from "../dtos/authDtos";
import useDto from "../utils/useDto";
import { ApiError } from "../utils/types";
import { ModalHandle } from "../components/design/Modal";
import PaymentModal from "../components/design/PaymentModal";

interface AuthContextProps {
  user: ResponseUserDto | null;
  accessToken: string | null;
  apiRequest: <T = void, B extends object = object>(
    path: string,
    method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH",
    dtoClass?: new () => B,
    body?: B,
    retry?: boolean,
    accessTokenOverride?: string
  ) => Promise<T>;
  setUser: (user: ResponseUserDto | null) => void;
  setAccessToken: (token: string | null) => void;
  userIsLoading: boolean;

  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updatePassword: (oldPassword: string, newPassword: string) => Promise<void>;
  updateEmail: (password: string, newEmail: string) => Promise<void>;
  createCheckoutSession: (type: "one-time" | "subscription") => Promise<string>;
  createPortalSession: () => Promise<string>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<ResponseUserDto | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [userIsLoading, setUserIsLoading] = useState<boolean>(true);
  const paymentModalRef = useRef<ModalHandle>(null);

  const apiRequest = async <T = void, B extends object = object>(
    path: string,
    method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH",
    dtoClass?: new () => B,
    body?: B,
    retry = true,
    accessTokenOverride?: string
  ): Promise<T> => {
    const url = `${import.meta.env.VITE_API_URL}${path}`;

    let headers: HeadersInit = {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...(accessTokenOverride
        ? { Authorization: `Bearer ${accessTokenOverride}` }
        : {}),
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
        const newSession = await refreshTokenPair();
        return apiRequest(
          path,
          method,
          dtoClass,
          body,
          false,
          newSession.accessToken
        );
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

      return response;
    } catch (error) {
      if (error instanceof ApiError && error.code === "UNAUTHORIZED") {
        setAccessToken(null);
        setUser(null);
        localStorage.removeItem("refreshToken");
      }
      throw error;
    }
  };

  const login = async (email: string, password: string) => {
    const response = await apiRequest<ResponseAuthDto>(
      "/auth/login",
      "POST",
      LoginDto,
      { email, password }
    );

    setAccessToken(response.accessToken);
    localStorage.setItem("refreshToken", response.refreshToken);
    setUser(response.user);
  };
  const register = async (email: string, password: string) => {
    const response = await apiRequest<ResponseAuthDto>(
      "/auth/register",
      "POST",
      RegisterDto,
      { email, password }
    );

    setAccessToken(response.accessToken);
    localStorage.setItem("refreshToken", response.refreshToken);
    setUser(response.user);
  };

  const logout = async () => {
    await apiRequest("/auth/logout", "POST", RefreshTokenDto, {
      refreshToken: localStorage.getItem("refreshToken"),
    });
    setAccessToken(null);
    setUser(null);
    localStorage.removeItem("refreshToken");
  };

  const updatePassword = async (oldPassword: string, newPassword: string) => {
    await apiRequest("/auth/password", "PUT", UpdatePasswordDto, {
      password: oldPassword,
      newPassword: newPassword,
    });

    setAccessToken(null);
    setUser(null);
    localStorage.removeItem("refreshToken");
  };

  const updateEmail = async (password: string, newEmail: string) => {
    await apiRequest("/auth/email", "PUT", UpdateEmailDto, {
      password,
      newEmail,
    });

    setUser((prevUser) => {
      if (!prevUser) return null;
      return { ...prevUser, email: newEmail };
    });
  };

  const createCheckoutSession = async (type: "one-time" | "subscription") => {
    const response = await apiRequest<CreateCheckoutSessionResponseDto>(
      "/auth/checkout-session",
      "POST",
      CreateCheckoutSessionDto,
      { type }
    );
    return response.sessionUrl;
  };

  const createPortalSession = async () => {
    const response = await apiRequest<CreatePortalSessionResponseDto>(
      "/auth/portal-session",
      "POST"
    );
    return response.sessionUrl;
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setUserIsLoading(true);
        await refreshTokenPair();
      } catch (error) {
        if (error instanceof ApiError && error.code === "UNAUTHORIZED") {
          setAccessToken(null);
          setUser(null);
          localStorage.removeItem("refreshToken");
        }
      } finally {
        setUserIsLoading(false);
      }
    };

    fetchUser();
  }, []);

  useEffect(() => {
    if (user && user.createdAt && user.paymentType === "none") {
      const userCreatedAt = new Date(user.createdAt);
      const now = new Date();
      const fourteenDaysAgo = new Date(now);
      fourteenDaysAgo.setDate(now.getDate() - 14);

      if (userCreatedAt < fourteenDaysAgo) {
        paymentModalRef.current?.open();
      } else {
        paymentModalRef.current?.close();
      }
    } else {
      paymentModalRef.current?.close();
    }
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        apiRequest,
        setUser,
        setAccessToken,
        userIsLoading,
        login,
        register,
        logout,
        updatePassword,
        updateEmail,
        createCheckoutSession,
        createPortalSession,
      }}
    >
      {children}
      <PaymentModal ref={paymentModalRef} disableClose={true} />
    </AuthContext.Provider>
  );
};

const useAuth = (): AuthContextProps => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export { AuthProvider, useAuth };
