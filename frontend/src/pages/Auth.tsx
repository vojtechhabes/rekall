import { useState } from "react";
import Input from "../components/design/Input";
import Button from "../components/design/Button";
import { useAuth } from "../contexts/AuthContext";
import useAsync from "../utils/useAsyncHook";
import { NormalError } from "../utils/types";

enum AuthMode {
  Login = "login",
  Register = "register",
}

const Auth = () => {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<AuthMode>(AuthMode.Login);

  const handleLogin = useAsync(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const email = formData.get("email") as string;
      const password = formData.get("password") as string;
      await login(email, password);
    },
    {
      successMessage: "Successfully logged in",
      loadingMessage: "Logging in...",
    },
  );

  const handleRegister = useAsync(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const email = formData.get("email") as string;
      const password = formData.get("password") as string;
      const repeatPassword = formData.get("repeat-password") as string;

      if (password !== repeatPassword) {
        throw new NormalError("Passwords do not match");
      }

      await register(email, password);
    },
    {
      successMessage: "Successfully registered",
      loadingMessage: "Registering...",
    },
  );

  return (
    <main className="box-layout">
      <div className="box-layout__column">
        {mode === AuthMode.Login && (
          <>
            <h1 className="heading heading--large">Welcome back!</h1>
            <p className="note">
              Get back to your content and continue yout learning journey.
            </p>
          </>
        )}
        {mode === AuthMode.Register && (
          <>
            <h1 className="heading heading--large">Let's get started!</h1>
            <p className="note">
              Create a new account to start your minimalist learning journey.
            </p>
          </>
        )}
      </div>
      <div className="box-layout__column">
        <section className="tabs">
          <button
            className={`tabs__tab ${
              mode === "register" ? "tabs__tab--active" : ""
            }`}
            onClick={() => setMode(AuthMode.Register)}
          >
            Register
          </button>
          <button
            className={`tabs__tab ${
              mode === "login" ? "tabs__tab--active" : ""
            }`}
            onClick={() => setMode(AuthMode.Login)}
          >
            Log in
          </button>
        </section>

        {mode === "login" && (
          <form className="form" onSubmit={handleLogin.execute}>
            <Input
              type="text"
              label="Email"
              icon="email"
              name="email"
              required
            />
            <Input
              type="password"
              label="Password"
              icon="lock"
              name="password"
              required
            />

            <section className="actions">
              <Button
                label="Continue"
                format="normal"
                color="primary"
                icon="arrow_forward"
                type="submit"
                disabled={handleLogin.loading}
              />
            </section>
          </form>
        )}

        {mode === "register" && (
          <form className="form" onSubmit={handleRegister.execute}>
            <Input
              type="text"
              label="Email"
              icon="email"
              name="email"
              required
            />
            <Input
              type="password"
              label="Password"
              icon="lock"
              name="password"
              required
            />
            <Input
              type="password"
              label="Repeat password"
              icon="lock"
              name="repeat-password"
              required
            />

            <section className="actions">
              <Button
                label="Continue"
                format="normal"
                color="primary"
                icon="arrow_forward"
                type="submit"
                disabled={handleRegister.loading}
              />
            </section>
          </form>
        )}
      </div>
    </main>
  );
};

export default Auth;
