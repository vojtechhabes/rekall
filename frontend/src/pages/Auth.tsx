import { useState } from "react";
import Input from "../components/design/Input";
import Button from "../components/design/Button";
import { useAuth } from "../contexts/AuthContext";

enum AuthMode {
  Login = "login",
  Register = "register",
}

const Auth = () => {
  const { loginExecute, loginLoading, registerExecute, registerLoading } =
    useAuth();
  const [mode, setMode] = useState<AuthMode>(AuthMode.Login);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    await loginExecute(email, password);
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    await registerExecute(email, password);
  };

  return (
    <main className="box-layout">
      <div className="box-layout__column">
        {mode === AuthMode.Login && (
          <>
            <h1 className="heading heading--large">Welcome back!</h1>
            <p className="note">
              Please log in to access your flashcards and to learn something
              new.
            </p>
          </>
        )}
        {mode === AuthMode.Register && (
          <>
            <h1 className="heading heading--large">Let's get started!</h1>
            <p className="note">
              Create new account to master your learning with the use of
              flashcards.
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
          <form className="form" onSubmit={handleLogin}>
            <Input type="text" label="Email" icon="email" name="email" />
            <Input
              type="password"
              label="Password"
              icon="lock"
              name="password"
            />

            <section className="actions">
              <Button
                label="Continue"
                format="normal"
                color="primary"
                icon="arrow_forward"
                type="submit"
                disabled={loginLoading}
              />
            </section>
          </form>
        )}

        {mode === "register" && (
          <form className="form" onSubmit={handleRegister}>
            <Input type="text" label="Email" icon="email" name="email" />
            <Input
              type="password"
              label="Password"
              icon="lock"
              name="password"
            />
            <Input
              type="password"
              label="Repeat password"
              icon="lock"
              name="repeat-password"
            />

            <section className="actions">
              <Button
                label="Continue"
                format="normal"
                color="primary"
                icon="arrow_forward"
                type="submit"
                disabled={registerLoading}
              />
            </section>
          </form>
        )}
      </div>
    </main>
  );
};

export default Auth;
