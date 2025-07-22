import {
  useState,
  useRef,
  useEffect,
  forwardRef,
  CSSProperties,
  useImperativeHandle,
} from "react";
import Button from "./Button";
import Modal, { ModalHandle } from "./Modal";
import { useContent } from "../../contexts/ContentContext";
import useAsync from "../../utils/useAsyncHook";
import TiptapReadOnly from "../TiptapReadOnly";
import Tiptap from "../Tiptap";

interface CardProps {
  setId?: string;
  cardId?: string;
  frontText: string;
  backText: string;
  description?: string;
  linkToSet?: boolean;
  editable?: boolean;
  size: "small" | "large";
  customColor?: string;
}

export interface CardHandle {
  flip: () => void;
  element: HTMLElement | null;
}

const Card = forwardRef<CardHandle, CardProps>(
  (
    {
      setId,
      cardId,
      frontText,
      backText,
      size,
      description,
      linkToSet,
      editable = true,
      customColor,
    }: CardProps,
    ref
  ) => {
    const { updateCard } = useContent();

    const [cardFlipped, setCardFlipped] = useState(false);
    const [animateFlip, setAnimateFlip] = useState(true);
    const [modalFrontText, setModalFrontText] = useState(frontText);
    const [modalBackText, setModalBackText] = useState(backText);

    const frontTextRef = useRef<HTMLParagraphElement>(null);
    const backTextRef = useRef<HTMLParagraphElement>(null);

    const articleRef = useRef<HTMLElement>(null);

    const adjustFontSize = (element: HTMLElement) => {
      const parent = element.parentElement as HTMLElement;
      let fontSize = size === "small" ? 1 : 1.4;
      element.style.fontSize = `${fontSize}rem`;

      while (
        element.scrollHeight > parent.clientHeight ||
        element.scrollWidth > parent.clientWidth
      ) {
        fontSize -= 0.05;
        element.style.fontSize = `${fontSize}rem`;
      }
    };

    useImperativeHandle(ref, () => ({
      flip: () => setCardFlipped((prev) => !prev),
      element: articleRef.current,
    }));

    useEffect(() => {
      setAnimateFlip(false);
      setCardFlipped(false);
      const timer = setTimeout(() => setAnimateFlip(true), 50);
      return () => clearTimeout(timer);
    }, [cardId]);

    useEffect(() => {
      if (frontTextRef.current) {
        adjustFontSize(frontTextRef.current);
      }
      if (backTextRef.current) {
        adjustFontSize(backTextRef.current);
      }
    }, [frontText, backText, size]);

    useEffect(() => {
      setModalFrontText(frontText);
      setModalBackText(backText);
    }, [frontText, backText]);

    const updateCardModalRef = useRef<ModalHandle>(null);

    const handleUpdateCard = useAsync(
      async () => {
        await updateCard(setId!, cardId!, {
          front: modalFrontText,
          back: modalBackText,
        });

        updateCardModalRef.current?.close();
      },
      {
        successMessage: "Card edited successfully!",
        loadingMessage: "Saving changes...",
      }
    );

    return (
      <>
        <article
          className={`card ${cardFlipped ? "card--flipped" : ""} ${
            !animateFlip ? "card--no-animation" : ""
          } card--${size}`}
          onClick={() => {
            setAnimateFlip(true);
            setCardFlipped(!cardFlipped);
          }}
          ref={articleRef}
          style={
            customColor
              ? ({ "--custom-color": customColor } as CSSProperties)
              : {}
          }
        >
          <div className="card__content">
            <section className="card__front">
              <div ref={frontTextRef} className="card__text">
                <TiptapReadOnly value={frontText} />
              </div>
              {setId && cardId && (
                <section
                  className="card__actions"
                  onClick={(e) => e.stopPropagation()}
                >
                  {editable && (
                    <Button
                      icon="edit"
                      format="small"
                      color="transparent"
                      onClick={() => updateCardModalRef.current?.open()}
                    />
                  )}
                  {linkToSet && (
                    <Button
                      icon="open_in_new"
                      format="small"
                      color="transparent"
                      to={`/set/${setId}`}
                    />
                  )}
                </section>
              )}
              {description && (
                <p className="card__description">{description}</p>
              )}
            </section>
            <section className="card__back">
              <div ref={backTextRef} className="card__text">
                <TiptapReadOnly value={backText} />
              </div>
              {setId && cardId && (
                <section
                  className="card__actions"
                  onClick={(e) => e.stopPropagation()}
                >
                  {editable && (
                    <Button
                      icon="edit"
                      format="small"
                      color="transparent"
                      onClick={() => updateCardModalRef.current?.open()}
                    />
                  )}
                  {linkToSet && (
                    <Button
                      icon="open_in_new"
                      format="small"
                      color="transparent"
                      to={`/set/${setId}`}
                    />
                  )}
                </section>
              )}
              {description && (
                <p className="card__description">{description}</p>
              )}
            </section>
          </div>
        </article>
        {setId && cardId && (
          <Modal ref={updateCardModalRef}>
            <h2 className="heading heading--medium">Edit card</h2>
            <section className="form">
              <Tiptap
                label="Front"
                value={modalFrontText}
                onChange={setModalFrontText}
              />
              <Tiptap
                label="Back"
                value={modalBackText}
                onChange={setModalBackText}
              />
              <section className="actions">
                <Button
                  format="normal"
                  color="primary"
                  label="Save"
                  icon="done"
                  onClick={handleUpdateCard.execute}
                  disabled={handleUpdateCard.loading}
                />
              </section>
            </section>
          </Modal>
        )}
      </>
    );
  }
);

export default Card;
