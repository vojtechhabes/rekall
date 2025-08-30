import Button from "../components/design/Button";
import Input from "../components/design/Input";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router";
import useAsync from "../utils/useAsyncHook";
import { NormalError } from "../utils/types";
import useStaggerAnimation from "../hooks/useStaggerAnimation";
import PaymentModal from "../components/design/PaymentModal";
import { ModalHandle } from "../components/design/Modal";
import { useRef } from "react";

const MyAccount = () => {
  const navigate = useNavigate();
  const { logout, updateEmail, updatePassword, user } = useAuth();
  const paymentModalRef = useRef<ModalHandle>(null);

  const { containerRef: columnsRef } = useStaggerAnimation();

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

  const handleUpdatePassword = useAsync(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const oldPassword = formData.get("oldPassword") as string;
      const newPassword = formData.get("newPassword") as string;
      const repeatNewPassword = formData.get("repeatNewPassword") as string;

      if (newPassword !== repeatNewPassword) {
        throw new NormalError("New passwords do not match");
      }

      await updatePassword(oldPassword, newPassword);
      navigate("/");
    },
    {
      successMessage: "Password changed successfully",
      loadingMessage: "Changing password...",
    }
  );

  const handleUpdateEmail = useAsync(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const password = formData.get("password") as string;
      const newEmail = formData.get("newEmail") as string;

      await updateEmail(password, newEmail);

      const passwordInput = form.elements.namedItem(
        "password"
      ) as HTMLInputElement;
      if (passwordInput) passwordInput.value = "";
    },
    {
      successMessage: "Email changed successfully",
      loadingMessage: "Changing email...",
    }
  );

  const getSubscriptionStatus = () => {
    if (!user) return null;

    if (user.paymentType === "none") {
      const created = new Date(user.createdAt);
      const now = new Date();
      const diff = now.getTime() - created.getTime();
      const daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));
      const daysRemaining = 14 - daysPassed;
      return {
        type: "trial",
        daysRemaining: Math.max(0, daysRemaining),
        expired: daysRemaining <= 0,
      };
    } else {
      return {
        type: user.paymentType,
      };
    }
  };

  const subscriptionStatus = getSubscriptionStatus();

  return (
    <>
      <main className="normal-layout">
        <section className="normal-layout__columns" ref={columnsRef}>
          <div className="normal-layout__column">
            <article className="normal-layout__box">
              <h2 className="heading heading--medium">Payment</h2>
              <p className="note">
                Here you can see the status of your payment and access to the
                Rekall app.
              </p>
              {subscriptionStatus?.type === "trial" ? (
                <>
                  <p className="note">
                    {subscriptionStatus.expired
                      ? "Your free trial has expired."
                      : `Free trial: ${subscriptionStatus.daysRemaining} days remaining.`}
                  </p>
                  <section className="actions">
                    <Button
                      label="Upgrade"
                      format="normal"
                      color="primary"
                      icon="star"
                      onClick={() => paymentModalRef.current?.open()}
                    />
                  </section>
                </>
              ) : subscriptionStatus?.type === "subscription" ? (
                <>
                  <p className="note">You have a monthly subscription.</p>
                  <section className="actions">
                    <Button
                      label="Manage billing"
                      format="normal"
                      color="primary"
                      icon="payment"
                      onClick={() =>
                        alert("Manage billing feature coming soon")
                      }
                    />
                  </section>
                </>
              ) : subscriptionStatus?.type === "one-time" ? (
                <>
                  <p className="note">You have made a one-time payment.</p>
                  <section className="actions">
                    <Button
                      label="Manage billing"
                      format="normal"
                      color="primary"
                      icon="payment"
                      onClick={() =>
                        alert("Manage billing feature coming soon")
                      }
                    />
                  </section>
                </>
              ) : null}
            </article>
            <article className="normal-layout__box">
              <h2 className="heading heading--medium">Password change</h2>
              <p className="note">
                Change your password to keep your account secure. Remember to
                use a strong password.
              </p>
              <form className="form" onSubmit={handleUpdatePassword.execute}>
                <Input
                  label="Old password"
                  icon="lock"
                  type="password"
                  name="oldPassword"
                  required
                />
                <Input
                  label="New password"
                  icon="lock"
                  type="password"
                  name="newPassword"
                  required
                />
                <Input
                  label="Repeat new password"
                  icon="lock"
                  type="password"
                  name="repeatNewPassword"
                  required
                />
                <section className="actions">
                  <Button
                    label="Change"
                    format="normal"
                    color="primary"
                    icon="done"
                    type="submit"
                    disabled={handleUpdatePassword.loading}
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
              <form className="form" onSubmit={handleUpdateEmail.execute}>
                <Input
                  label="New email"
                  icon="email"
                  type="email"
                  name="newEmail"
                  defaultValue={user?.email || ""}
                  required
                />
                <Input
                  label="Password for confirmation"
                  icon="lock"
                  type="password"
                  name="password"
                  required
                />
                <section className="actions">
                  <Button
                    label="Change"
                    format="normal"
                    color="primary"
                    icon="done"
                    type="submit"
                    disabled={handleUpdateEmail.loading}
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
                  color="danger"
                  icon="logout"
                  onClick={handleLogout.execute}
                  disabled={handleLogout.loading}
                />
              </section>
            </article>
          </div>
        </section>
      </main>
      <PaymentModal ref={paymentModalRef} />
    </>
  );
};

export default MyAccount;
