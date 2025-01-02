import { useState } from "react";
import Button from "./Button";

interface SmallCardProps {
  frontText: string;
  backText: string;
}

const SmallCard = ({ frontText, backText }: SmallCardProps) => {
  const [cardFlipped, setCardFlipped] = useState(false);
  return (
    <article
      className={`card card--small ${cardFlipped ? "card--flipped" : ""}`}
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

export default SmallCard;
