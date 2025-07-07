import { useState, useRef, useEffect, forwardRef } from "react";
import Button from "./Button";
import Modal, { ModalHandle } from "./Modal";
import Textarea from "./Textarea";
import { useContent } from "../../contexts/ContentContext";
import useAsync from "../../utils/useAsyncHook";

interface CardProps {
  setId?: string;
  cardId?: string;
  frontText: string;
  backText: string;
  description?: string;
  linkToSet?: boolean;
  editable?: boolean;
  size: "small" | "large";
}

const Card = forwardRef<HTMLElement, CardProps>(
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
    }: CardProps,
    ref
  ) => {
    const { updateCard } = useContent();

    const [cardFlipped, setCardFlipped] = useState(false);
    const [animateFlip, setAnimateFlip] = useState(true);

    const frontTextRef = useRef<HTMLParagraphElement>(null);
    const backTextRef = useRef<HTMLParagraphElement>(null);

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

    const updateCardModalRef = useRef<ModalHandle>(null);

    const handleUpdateCard = useAsync(
      async (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;
        const formData = new FormData(form);
        const front = formData.get("front") as string;
        const back = formData.get("back") as string;

        await updateCard(setId!, cardId!, { front, back });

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
          ref={ref}
        >
          <div className="card__content">
            <section className="card__front">
              <p ref={frontTextRef} className="card__text">
                {frontText}
              </p>
              {setId && cardId && (
                <section
                  className="card__actions"
                  onClick={(e) => e.stopPropagation()}
                >
                  {editable && (
                    <Button
                      icon="edit"
                      format="small"
                      color="container"
                      onClick={() => updateCardModalRef.current?.open()}
                    />
                  )}
                  {linkToSet && (
                    <Button
                      icon="open_in_new"
                      format="small"
                      color="container"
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
              <p ref={backTextRef} className="card__text">
                {backText}
              </p>
              {setId && cardId && (
                <section
                  className="card__actions"
                  onClick={(e) => e.stopPropagation()}
                >
                  {editable && (
                    <Button
                      icon="edit"
                      format="small"
                      color="container"
                      onClick={() => updateCardModalRef.current?.open()}
                    />
                  )}
                  {linkToSet && (
                    <Button
                      icon="open_in_new"
                      format="small"
                      color="container"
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
            <p className="note">
              Change the front and back content of the card.
            </p>
            <form className="form" onSubmit={handleUpdateCard.execute}>
              <Textarea
                label="Front"
                name="front"
                required
                defaultValue={frontText}
              />
              <Textarea
                label="Back"
                name="back"
                required
                defaultValue={backText}
              />
              <section className="actions">
                <Button
                  type="submit"
                  format="normal"
                  color="primary"
                  label="Save"
                  icon="done"
                />
              </section>
            </form>
          </Modal>
        )}
      </>
    );
  }
);

export default Card;
