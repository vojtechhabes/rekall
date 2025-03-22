import Button from "../components/design/Button";
import Header from "../components/design/Header";
import Input from "../components/design/Input";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router";
import useAsync from "../utils/useAsyncHook";

const MyAccount = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = useAsync(
    async () => {
      await logout();
      navigate("/");
    },
    {
      successMessage: "Successfully logged out",
      loadingMessage: "Logging out...",
    }
  );
  return (
    <>
      <Header title="My account" backLink="/" />
      <main className="normal-layout">
        <section className="normal-layout__columns">
          <div className="normal-layout__column">
            <article className="normal-layout__box">
              <h2 className="heading heading--medium">Password change</h2>
              <p className="note">
                Change your password to keep your account secure. Remember to
                use a strong password.
              </p>
              <form className="form">
                <Input label="Old password" icon="lock" type="password" />
                <Input label="New password" icon="lock" type="password" />
                <Input
                  label="Repeat new password"
                  icon="lock"
                  type="password"
                />
                <section className="actions">
                  <Button
                    label="Change"
                    format="normal"
                    color="primary"
                    icon="done"
                    type="submit"
                  />
                </section>
              </form>
            </article>
          </div>
          <div className="normal-layout__column">
            <article className="normal-layout__box">
              <h2 className="heading heading--medium">Email change</h2>
              <p className="note">
                Your email is used for login and password recovery. Make sure to
                use an email you have access to.
              </p>
              <form className="form">
                <Input label="New email" icon="email" type="email" />
                <section className="actions">
                  <Button
                    label="Change"
                    format="normal"
                    color="primary"
                    icon="done"
                    type="submit"
                  />
                </section>
              </form>
            </article>
            <article className="normal-layout__box">
              <h2 className="heading heading--medium">Logout</h2>
              <p className="note">
                If you logout, you will be redirected to the login page. You can
                log back in again anytime.
              </p>
              <section className="actions">
                <Button
                  label="Logout"
                  format="normal"
                  color="primary"
                  icon="logout"
                  onClick={handleLogout.execute}
                  disabled={handleLogout.loading}
                />
              </section>
            </article>
          </div>
        </section>
      </main>
    </>
  );
};

export default MyAccount;
