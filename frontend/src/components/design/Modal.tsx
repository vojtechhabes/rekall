import {
  ReactNode,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
  useEffect,
} from "react";
import { createPortal } from "react-dom";
import Button from "./Button";
import gsap from "gsap";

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
    const modalRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const isMobile = () => window.innerWidth <= 660;

    const openModal = () => {
      setIsOpen(true);
    };

    const closeModal = () => {
      if (modalRef.current && contentRef.current) {
        const tl = gsap.timeline();

        if (isMobile()) {
          tl.to(contentRef.current, {
            y: "100%",
            duration: 0.2,
            ease: "power2.in",
          })
            .to(
              modalRef.current,
              {
                opacity: 0,
                duration: 0.2,
                ease: "power2.in",
              },
              "-=0.1"
            )
            .call(() => {
              setIsOpen(false);
            });
        } else {
          tl.to(contentRef.current, {
            opacity: 0,
            y: -10,
            scale: 0.98,
            duration: 0.3,
            ease: "power2.inOut",
          })
            .to(
              modalRef.current,
              {
                opacity: 0,
                duration: 0.3,
                ease: "power2.inOut",
              },
              "-=0.2"
            )
            .call(() => {
              setIsOpen(false);
            });
        }
      }
    };

    useEffect(() => {
      if (isOpen && modalRef.current && contentRef.current) {
        gsap.set(modalRef.current, { opacity: 0 });

        const tl = gsap.timeline();

        if (isMobile()) {
          gsap.set(contentRef.current, { y: "100%" });

          tl.to(modalRef.current, {
            opacity: 1,
            duration: 0.2,
            ease: "power2.out",
          }).to(
            contentRef.current,
            {
              y: "0%",
              duration: 0.2,
              ease: "power2.out",
            },
            "-=0.1"
          );
        } else {
          gsap.set(contentRef.current, {
            opacity: 0,
            y: 10,
            scale: 0.98,
          });

          tl.to(modalRef.current, {
            opacity: 1,
            duration: 0.3,
            ease: "power2.outIn",
          }).to(
            contentRef.current,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.3,
              ease: "power2.outIn",
            },
            "-=0.2"
          );
        }
      }
    }, [isOpen]);

    useImperativeHandle(ref, () => ({
      open: openModal,
      close: closeModal,
    }));

    return (
      <>
        {activator && <span onClick={openModal}>{activator}</span>}
        {isOpen &&
          createPortal(
            <div ref={modalRef} className="modal" onClick={closeModal}>
              <article
                ref={contentRef}
                className="modal__content"
                onClick={(e) => e.stopPropagation()}
              >
                {children}
                <span className="modal__close">
                  <Button
                    icon="close"
                    format="small"
                    color="container"
                    onClick={closeModal}
                  />
                </span>
              </article>
            </div>,
            document.getElementById("root") || document.body
          )}
      </>
    );
  }
);

export default Modal;
