import Button from "../components/design/Button";
import Header from "../components/design/Header";
import Card from "../components/design/Card";

const LearnSet = () => {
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
        <Card frontText="Front text" backText="Back text" size="large" />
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
