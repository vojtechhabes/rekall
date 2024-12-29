import { useState } from "react";
import Input from "../components/design/Input";

const Auth = () => {
  const [mode, setMode] = useState("login");
  return (
    <main className="box-layout">
      <div className="box-layout__column">
        {mode === "login" && (
          <>
            <h1 className="heading heading--large">Welcome back!</h1>
            <p>
              Please log in to access your flashcards and to learn something
              new.
            </p>
          </>
        )}
        {mode === "register" && (
          <>
            <h1 className="heading heading--large">Let's get started!</h1>
            <p>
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
            onClick={() => setMode("register")}
          >
            Register
          </button>
          <button
            className={`tabs__tab ${
              mode === "login" ? "tabs__tab--active" : ""
            }`}
            onClick={() => setMode("login")}
          >
            Log in
          </button>
        </section>

        {mode === "login" && (
          <form className="form">
            <Input type="text" label="Email" icon="email" name="email" />
            <Input
              type="password"
              label="Password"
              icon="lock"
              name="password"
            />

            <section className="actions">
              <button className="button button--primary button--normal">
                <i className="material-symbols-rounded button__icon">
                  arrow_forward
                </i>
                <span className="button__text">Continue</span>
              </button>
            </section>
          </form>
        )}

        {mode === "register" && (
          <form className="form">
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
              <button className="button button--primary button--normal">
                <i className="material-symbols-rounded button__icon">
                  arrow_forward
                </i>
                <span className="button__text">Continue</span>
              </button>
            </section>
          </form>
        )}
      </div>
    </main>
  );
};

export default Auth;
