import { useState } from "react";

interface SmallCardProps {
  frontText: string;
  backText: string;
}

const SmallCard = ({ frontText, backText }: SmallCardProps) => {
  const [cardFlipped, setCardFlipped] = useState(false);
  return (
    <article
      className={`card ${cardFlipped ? "card--flipped" : ""}`}
      onClick={() => setCardFlipped(!cardFlipped)}
    >
      <div className="card__content">
        <section className="card__front">
          <p className="card__text">{frontText}</p>
          <section
            className="card__actions"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="button button--small-icon">
              <i className="material-symbols-rounded">edit</i>
            </button>
          </section>
        </section>
        <section className="card__back">
          <p className="card__text">{backText}</p>
          <section
            className="card__actions"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="button button--small-icon">
              <i className="material-symbols-rounded">edit</i>
            </button>
          </section>
        </section>
      </div>
    </article>
  );
};

export default SmallCard;
