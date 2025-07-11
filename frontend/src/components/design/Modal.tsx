import { ReactNode, useState, forwardRef, useImperativeHandle } from "react";
import Button from "./Button";

interface ModalProps {
  activator?: ReactNode;
  children: ReactNode;
}

export interface ModalHandle {
  open: () => void;
  close: () => void;
}

const Modal = forwardRef<ModalHandle, ModalProps>(
  ({ activator, children }, ref) => {
    const [isOpen, setIsOpen] = useState(false);

    useImperativeHandle(ref, () => ({
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }));

    return (
      <>
        {activator && <span onClick={() => setIsOpen(true)}>{activator}</span>}
        {isOpen && (
          <div className="modal" onClick={() => setIsOpen(false)}>
            <article
              className="modal__content"
              onClick={(e) => e.stopPropagation()}
            >
              {children}
              <span className="modal__close">
                <Button
                  icon="close"
                  format="small"
                  color="container"
                  onClick={() => setIsOpen(false)}
                />
              </span>
            </article>
          </div>
        )}
      </>
    );
  }
);

export default Modal;
