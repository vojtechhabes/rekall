import Button from "../components/design/Button";
import Header from "../components/design/Header";
import Input from "../components/design/Input";
import Card from "../components/design/Card";
import Select from "../components/design/Select";

const SetPage = () => {
  return (
    <>
      <Header title="Example set" backLink="/" />
      <main className="normal-layout">
        <section className="fab">
          <Button
            icon="more_vert"
            format="large"
            color="secondary"
            to="/set/edit"
          />
          <Button
            icon="school"
            format="large"
            color="primary"
            to="/set/learn"
          />
        </section>

        <section className="normal-layout__columns">
          <div className="normal-layout__column">
            <article className="normal-layout__box">
              <h2 className="heading heading--medium">Edit details</h2>
              <section className="form">
                <Input
                  label="Name"
                  icon="title"
                  type="text"
                  defaultValue="Example set"
                />
                <Select
                  label="Color"
                  icon="palette"
                  options={[
                    { value: "red", label: "Red" },
                    { value: "orange", label: "Orange" },
                    { value: "yellow", label: "Yellow" },
                    { value: "green", label: "Green" },
                    { value: "teal", label: "Teal" },
                    { value: "blue", label: "Blue" },
                    { value: "purple", label: "Purple" },
                    { value: "pink", label: "Pink" },
                  ]}
                />
              </section>
            </article>
          </div>
          <div className="normal-layout__column">
            <article className="normal-layout__box">
              <h2 className="heading heading--medium">Information</h2>
              <section className="icon-list">
                <div className="icon-list__item">
                  <i className="material-symbols-rounded">calendar_add_on</i>
                  <h3 className="icon-list__title">Created</h3>
                  <p className="icon-list__text">12. 9. 2024</p>
                </div>
                <div className="icon-list__item">
                  <i className="material-symbols-rounded">calendar_view_day</i>
                  <h3 className="icon-list__title">Cards count</h3>
                  <p className="icon-list__text">10</p>
                </div>
              </section>
            </article>
          </div>
        </section>

        <section className="normal-layout__group">
          <h2 className="heading heading--medium">Cards</h2>
          <ul className="cards-list">
            <li>
              <Card frontText="Front text" backText="Back text" size="small" />
            </li>
            <li>
              <Card frontText="Front text" backText="Back text" size="small" />
            </li>
            <li>
              <Card frontText="Front text" backText="Back text" size="small" />
            </li>
            <li>
              <Card frontText="Front text" backText="Back text" size="small" />
            </li>
            <li>
              <Card frontText="Front text" backText="Back text" size="small" />
            </li>
          </ul>
        </section>
      </main>
    </>
  );
};

export default SetPage;
