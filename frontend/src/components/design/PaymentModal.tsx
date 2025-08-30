import { forwardRef, useRef, useImperativeHandle, useState } from "react";
import Modal, { ModalHandle } from "./Modal";
import Button from "./Button";
import { useAuth } from "../../contexts/AuthContext";

interface PaymentModalProps {
  disableClose?: boolean;
}

const PaymentModal = forwardRef<ModalHandle, PaymentModalProps>(
  ({ disableClose = false }, ref) => {
    const { user } = useAuth();
    const modalRef = useRef<ModalHandle>(null);
    const [paymentPlan, setPaymentPlan] = useState<"monthly" | "one-time">(
      "monthly"
    );

    useImperativeHandle(ref, () => modalRef.current!, []);

    return (
      <Modal ref={modalRef} disableClose={disableClose}>
        <h2 className="heading heading--medium">Upgrade your account</h2>
        <p className="note">
          {user &&
          new Date(user.createdAt).getTime() <
            Date.now() - 14 * 24 * 60 * 60 * 1000 &&
          user.paymentType === "none" ? (
            <>
              Your free trial has expired. To continue using Rekall, please
              upgrade your account.
            </>
          ) : (
            user &&
            user.paymentType === "none" && (
              <>
                You have still{" "}
                {14 -
                  (new Date().getDate() -
                    new Date(user.createdAt).getDate())}{" "}
                days left in your free trial. You can upgrade your account at
                any time.
              </>
            )
          )}
        </p>
        <section className="tabs">
          <button
            className={`tabs__tab ${
              paymentPlan === "monthly" ? "tabs__tab--active" : ""
            }`}
            onClick={() => setPaymentPlan("monthly")}
          >
            Monthly
          </button>
          <button
            className={`tabs__tab ${
              paymentPlan === "one-time" ? "tabs__tab--active" : ""
            }`}
            onClick={() => setPaymentPlan("one-time")}
          >
            One time
          </button>
        </section>

        <section className="plan-card">
          {paymentPlan === "monthly" ? (
            <>
              <p className="plan-card__price">$2.99/month</p>
              <p className="plan-card__description">
                For casual learners. Cancel anytime.
              </p>
            </>
          ) : (
            <>
              <p className="plan-card__price">$39.99</p>
              <p className="plan-card__description">Pay once, learn forever.</p>
            </>
          )}
        </section>

        <section className="actions">
          <Button
            icon="star"
            format="normal"
            color="primary"
            label="Upgrade now"
            onClick={() => {
              alert(
                `Payment flow for ${paymentPlan} plan will be implemented here`
              );
            }}
          />
        </section>
      </Modal>
    );
  }
);

export default PaymentModal;
