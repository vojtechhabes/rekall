import Button from "../components/design/Button";
import Header from "../components/design/Header";
import TextareaAutosize from "react-textarea-autosize";

const EditSet = () => {
  return (
    <>
      <Header title="Example set" backLink="/set" />
      <main className="normal-layout">
        <section className="fab">
          <Button icon="add" format="large" color="primary" />
        </section>

        <section className="normal-layout__group">
          <h2 className="heading heading--medium">Edit set</h2>
          <ul className="cards-edit-list">
            <li>
              <article className="cards-edit-list__card">
                <section className="cards-edit-list__textarea-container">
                  <label className="cards-edit-list__label">Front</label>
                  <TextareaAutosize
                    className="cards-edit-list__textarea"
                    minRows={3}
                    defaultValue="Front text"
                  />
                </section>
                <section className="cards-edit-list__textarea-container">
                  <label className="cards-edit-list__label">Back</label>
                  <TextareaAutosize
                    className="cards-edit-list__textarea"
                    minRows={3}
                    defaultValue="Back text"
                  />
                </section>
                <section className="cards-edit-list__actions">
                  <Button
                    format="normal"
                    color="background"
                    icon="drag_indicator"
                  />
                  <Button format="normal" color="background" icon="delete" />
                </section>
                <button className="button button--primary button--small cards-edit-list__add-card">
                  <i className="material-symbols-rounded button__icon">add</i>
                </button>
              </article>
            </li>
            <li>
              <article className="cards-edit-list__card">
                <section className="cards-edit-list__textarea-container">
                  <label className="cards-edit-list__label">Front</label>
                  <TextareaAutosize
                    className="cards-edit-list__textarea"
                    minRows={3}
                    defaultValue="Front text"
                  />
                </section>
                <section className="cards-edit-list__textarea-container">
                  <label className="cards-edit-list__label">Back</label>
                  <TextareaAutosize
                    className="cards-edit-list__textarea"
                    minRows={3}
                    defaultValue="Back text"
                  />
                </section>
                <section className="cards-edit-list__actions">
                  <Button
                    format="normal"
                    color="background"
                    icon="drag_indicator"
                  />
                  <Button format="normal" color="background" icon="delete" />
                </section>
                <button className="button button--primary button--small cards-edit-list__add-card">
                  <i className="material-symbols-rounded button__icon">add</i>
                </button>
              </article>
            </li>
            <li>
              <article className="cards-edit-list__card">
                <section className="cards-edit-list__textarea-container">
                  <label className="cards-edit-list__label">Front</label>
                  <TextareaAutosize
                    className="cards-edit-list__textarea"
                    minRows={3}
                    defaultValue="Front text"
                  />
                </section>
                <section className="cards-edit-list__textarea-container">
                  <label className="cards-edit-list__label">Back</label>
                  <TextareaAutosize
                    className="cards-edit-list__textarea"
                    minRows={3}
                    defaultValue="Back text"
                  />
                </section>
                <section className="cards-edit-list__actions">
                  <Button
                    format="normal"
                    color="background"
                    icon="drag_indicator"
                  />
                  <Button format="normal" color="background" icon="delete" />
                </section>
                <button className="button button--primary button--small cards-edit-list__add-card">
                  <i className="material-symbols-rounded button__icon">add</i>
                </button>
              </article>
            </li>
            <li>
              <article className="cards-edit-list__card">
                <section className="cards-edit-list__textarea-container">
                  <label className="cards-edit-list__label">Front</label>
                  <TextareaAutosize
                    className="cards-edit-list__textarea"
                    minRows={3}
                    defaultValue="Front text"
                  />
                </section>
                <section className="cards-edit-list__textarea-container">
                  <label className="cards-edit-list__label">Back</label>
                  <TextareaAutosize
                    className="cards-edit-list__textarea"
                    minRows={3}
                    defaultValue="Back text"
                  />
                </section>
                <section className="cards-edit-list__actions">
                  <Button
                    format="normal"
                    color="background"
                    icon="drag_indicator"
                  />
                  <Button format="normal" color="background" icon="delete" />
                </section>
                <button className="button button--primary button--small cards-edit-list__add-card">
                  <i className="material-symbols-rounded button__icon">add</i>
                </button>
              </article>
            </li>
            <li>
              <article className="cards-edit-list__card">
                <section className="cards-edit-list__textarea-container">
                  <label className="cards-edit-list__label">Front</label>
                  <TextareaAutosize
                    className="cards-edit-list__textarea"
                    minRows={3}
                    defaultValue="Front text"
                  />
                </section>
                <section className="cards-edit-list__textarea-container">
                  <label className="cards-edit-list__label">Back</label>
                  <TextareaAutosize
                    className="cards-edit-list__textarea"
                    minRows={3}
                    defaultValue="Back text"
                  />
                </section>
                <section className="cards-edit-list__actions">
                  <Button
                    format="normal"
                    color="background"
                    icon="drag_indicator"
                  />
                  <Button format="normal" color="background" icon="delete" />
                </section>
                <button className="button button--primary button--small cards-edit-list__add-card">
                  <i className="material-symbols-rounded button__icon">add</i>
                </button>
              </article>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
};

export default EditSet;
