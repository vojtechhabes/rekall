import { useState } from "react";
import Button from "./Button";

interface SmallCardProps {
  frontText: string;
  backText: string;
  size: "small" | "large";
}

const Card = ({ frontText, backText, size }: SmallCardProps) => {
  const [cardFlipped, setCardFlipped] = useState(false);
  return (
    <article
      className={`card ${cardFlipped ? "card--flipped" : ""} card--${size}`}
      onClick={() => setCardFlipped(!cardFlipped)}
    >
      <div className="card__content">
        <section className="card__front">
          <p className="card__text">{frontText}</p>
          <section
            className="card__actions"
            onClick={(e) => e.stopPropagation()}
          >
            <Button icon="edit" format="small" color="container" />
          </section>
        </section>
        <section className="card__back">
          <p className="card__text">{backText}</p>
          <section
            className="card__actions"
            onClick={(e) => e.stopPropagation()}
          >
            <Button icon="edit" format="small" color="container" />
          </section>
        </section>
      </div>
    </article>
  );
};

export default Card;
