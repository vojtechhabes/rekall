import { ReactNode, forwardRef, useImperativeHandle, useRef } from "react";
import Modal, { ModalHandle } from "./Modal";
import ButtonList from "./ButtonList";

export interface ButtonListItem {
  icon?: string;
  label: string;
  to?: string;
  onClick?: () => void;
}

interface ButtonListModalProps {
  activator?: ReactNode;
  title: string;
  description?: string;
  items: ButtonListItem[];
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}

export interface ButtonListModalHandle {
  open: () => void;
  close: () => void;
}

const ButtonListModal = forwardRef<ButtonListModalHandle, ButtonListModalProps>(
  ({ activator, title, description, items, headingLevel = 2 }, ref) => {
    const modalRef = useRef<ModalHandle>(null);
    const HeadingTag = `h${headingLevel}` as keyof JSX.IntrinsicElements;

    useImperativeHandle(ref, () => ({
      open: () => modalRef.current?.open(),
      close: () => modalRef.current?.close(),
    }));

    return (
      <Modal activator={activator} ref={modalRef}>
        <HeadingTag className="heading heading--large">{title}</HeadingTag>
        {description && <p className="note">{description}</p>}
        <ButtonList items={items} />
      </Modal>
    );
  }
);

export default ButtonListModal;
