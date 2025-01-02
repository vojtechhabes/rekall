import { useState } from "react";
import Button from "../components/design/Button";
import Header from "../components/design/Header";

const LearnSet = () => {
  const [cardFlipped, setCardFlipped] = useState(false);

  return (
    <>
      <Header title="Example set" backLink="/set" />
      <main className="learn-layout">
        <section className="learn-layout__progress-container">
          <div className="learn-layout__progress">
            <div
              className="learn-layout__progress-bar"
              style={{ width: "10%" }}
            ></div>
          </div>
          <p className="learn-layout__progress-text">1/10</p>
        </section>
        <article
          className={`card card--large ${cardFlipped ? "card--flipped" : ""}`}
          onClick={() => setCardFlipped(!cardFlipped)}
        >
          <div className="card__content">
            <section className="card__front">
              <p className="card__text">Front text</p>
              <section
                className="card__actions"
                onClick={(e) => e.stopPropagation()}
              >
                <Button icon="edit" format="small" color="container" />
              </section>
            </section>
            <section className="card__back">
              <p className="card__text">Back text</p>
              <section
                className="card__actions"
                onClick={(e) => e.stopPropagation()}
              >
                <Button icon="edit" format="small" color="container" />
              </section>
            </section>
          </div>
        </article>
        <section className="learn-layout__actions">
          <Button icon="undo" format="normal" color="background" />
          <section className="learn-layout__card-actions">
            <Button icon="close" format="normal" color="primary" />
            <Button icon="done" format="normal" color="primary" />
          </section>
          <Button icon="more_vert" format="normal" color="background" />
        </section>
      </main>
    </>
  );
};

export default LearnSet;
