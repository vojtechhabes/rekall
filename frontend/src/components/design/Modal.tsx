import {
  ReactNode,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
  useEffect,
} from "react";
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
            scale: 0.9,
            opacity: 0,
            duration: 0.25,
            ease: "back.in(2)",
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
          gsap.set(contentRef.current, { scale: 0.9, opacity: 0 });

          tl.to(modalRef.current, {
            opacity: 1,
            duration: 0.2,
            ease: "power2.out",
          }).to(
            contentRef.current,
            {
              scale: 1,
              opacity: 1,
              duration: 0.25,
              ease: "back.out(2)",
            },
            "-=0.1"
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
        {isOpen && (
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
          </div>
        )}
      </>
    );
  }
);

export default Modal;
