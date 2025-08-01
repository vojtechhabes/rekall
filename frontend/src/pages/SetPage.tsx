import Button from "../components/design/Button";
import Input from "../components/design/Input";
import Card from "../components/design/Card";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useContent } from "../contexts/ContentContext";
import { ResponseSetDto } from "../dtos/setDtos";
import useAsync from "../utils/useAsyncHook";
import { ResponseCardDto } from "../dtos/cardDtos";
import ButtonListModal, {
  ButtonListModalHandle,
} from "../components/design/ButtonListModal";
import Modal, { ModalHandle } from "../components/design/Modal";
import ColorSelect from "../components/ColorSelect";
import LoadingBox from "../components/design/LoadingBox";
import { createPortal } from "react-dom";
import useStaggerAnimation, {
  calculateSequentialDelay,
} from "../hooks/useStaggerAnimation";

const SetPage = () => {
  const { setId } = useParams();
  const { sets, cards, fetchSet, updateSet, fetchCards, deleteSet, exportSet } =
    useContent();
  const navigate = useNavigate();

  const deleteConfirmModalRef = useRef<ModalHandle>(null);
  const setDetailsModalRef = useRef<ButtonListModalHandle>(null);

  const [currentSet, setCurrentSet] = useState<ResponseSetDto | null>(
    sets.get(setId!) || null
  );
  const [currentCards, setCurrentCards] = useState<ResponseCardDto[] | null>(
    cards.get(setId!) || null
  );

  const { containerRef: columnsRef } = useStaggerAnimation([!!currentSet]);
  const { containerRef: cardsRef } = useStaggerAnimation([!!currentCards], {
    startDelay: calculateSequentialDelay(2),
  });

  const [selectedColor, setSelectedColor] = useState<string | null>(
    currentSet?.color || null
  );

  const handleFetchSet = useAsync(async () => {
    const set = await fetchSet(setId!);
    setCurrentSet(set);
  });

  const handleFetchCards = useAsync(async () => {
    const cards = await fetchCards(setId!);
    setCurrentCards(cards);
  });

  const handleUpdateSet = useAsync(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const name = formData.get("name") as string;

      await updateSet(setId!, { name, color: selectedColor });
    },
    {
      successMessage: "Set updated",
      loadingMessage: "Updating set...",
    }
  );

  const handleDeleteSet = useAsync(
    async () => {
      const parentFolderId = currentSet?.parentFolderId;
      if (parentFolderId) {
        navigate("/folder/" + parentFolderId);
      } else {
        navigate("/");
      }
      setTimeout(async () => {
        await deleteSet(setId!);
        deleteConfirmModalRef.current?.close();
      }, 300);
    },
    {
      successMessage: "Set deleted",
      loadingMessage: "Deleting set...",
    }
  );

  const handleExportSet = useAsync(
    async (setId: string) => {
      await exportSet(setId);
      setDetailsModalRef.current?.close();
    },
    {
      successMessage: "Set exported",
      loadingMessage: "Exporting set...",
    }
  );

  useEffect(() => {
    setCurrentSet(sets.get(setId!) || null);
    setSelectedColor(sets.get(setId!)?.color || null);
  }, [setId, sets]);

  useEffect(() => {
    setCurrentCards(cards.get(setId!) || null);
  }, [setId, cards]);

  useEffect(() => {
    if (!currentSet) {
      handleFetchSet.execute();
    }
  }, [currentSet]);

  useEffect(() => {
    if (!currentCards) {
      handleFetchCards.execute();
    }
  }, [currentCards]);

  return (
    <>
      <main className="normal-layout">
        {createPortal(
          <section className="fab">
            <ButtonListModal
              activator={
                <Button icon="more_vert" format="large" color="secondary" />
              }
              ref={setDetailsModalRef}
              title="Set options"
              items={[
                {
                  label: "Delete",
                  icon: "delete",
                  onClick: () => {
                    setDetailsModalRef.current?.close();
                    setTimeout(() => {
                      deleteConfirmModalRef.current?.open();
                    }, 300);
                  },
                },
                {
                  label: "Edit cards",
                  icon: "edit",
                  onClick: () => {
                    setDetailsModalRef.current?.close();
                    setTimeout(() => {
                      navigate(`/set/${setId}/edit`);
                    }, 300);
                  },
                },
                {
                  label: "Export",
                  icon: "download",
                  onClick: () => {
                    handleExportSet.execute(setId!);
                  },
                },
              ]}
            />
            <Button
              icon="school"
              format="large"
              color="primary"
              to={`/set/${setId}/learn`}
            />

            <Modal ref={deleteConfirmModalRef}>
              <h3 className="heading heading--medium">Delete set</h3>
              <p className="note">
                Are you sure you want to delete this set? This action cannot be
                undone.
              </p>
              <section className="actions">
                <Button
                  color="danger"
                  format="normal"
                  icon="delete"
                  label="Delete"
                  onClick={handleDeleteSet.execute}
                />
              </section>
            </Modal>
          </section>,
          document.getElementById("root") || document.body
        )}

        {(handleFetchSet.loading || handleFetchCards.loading) && (
          <LoadingBox message="Loading set and cards..." />
        )}

        {(handleFetchSet.error || handleFetchCards.error) && (
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">Something went wrong</h2>
            {handleFetchSet.error && (
              <p className="note">
                While fetching set details: {handleFetchSet.error.message}
              </p>
            )}
            {handleFetchCards.error && (
              <p className="note">
                While fetching cards in this set:{" "}
                {handleFetchCards.error.message}
              </p>
            )}
          </article>
        )}

        {currentSet && (
          <section className="normal-layout__columns" ref={columnsRef}>
            <div className="normal-layout__column">
              <article className="normal-layout__box">
                <h2 className="heading heading--medium">Edit details</h2>
                <form className="form" onSubmit={handleUpdateSet.execute}>
                  <Input
                    label="Name"
                    icon="title"
                    type="text"
                    name="name"
                    defaultValue={currentSet.name}
                  />
                  <ColorSelect
                    selectedColor={selectedColor}
                    onColorSelect={setSelectedColor}
                  />
                  <section className="actions">
                    <Button
                      label="Save"
                      format="normal"
                      color="primary"
                      type="submit"
                      icon="done"
                      disabled={handleUpdateSet.loading}
                    />
                  </section>
                </form>
              </article>
            </div>
            <div className="normal-layout__column">
              <article className="normal-layout__box">
                <h2 className="heading heading--medium">Information</h2>
                <section className="icon-list">
                  <div className="icon-list__item">
                    <i className="material-symbols-rounded">title</i>
                    <h3 className="icon-list__title">Name</h3>
                    <p className="icon-list__text">{currentSet.name}</p>
                  </div>
                  <div className="icon-list__item">
                    <i className="material-symbols-rounded">calendar_add_on</i>
                    <h3 className="icon-list__title">Created</h3>
                    <p className="icon-list__text">
                      {new Date(currentSet.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  {currentCards && (
                    <div className="icon-list__item">
                      <i className="material-symbols-rounded">
                        calendar_view_day
                      </i>
                      <h3 className="icon-list__title">Cards count</h3>
                      <p className="icon-list__text">
                        {currentCards.length} card
                        {currentCards.length > 1 ? "s" : ""}
                      </p>
                    </div>
                  )}
                </section>
              </article>
            </div>
          </section>
        )}

        {currentCards && (
          <section className="normal-layout__group">
            <h2 className="heading heading--medium">Cards</h2>
            {currentCards.length === 0 ? (
              <p className="note">There are no cards here. 😢</p>
            ) : (
              <ul className="cards-list" ref={cardsRef}>
                {currentCards.map((card) => (
                  <li key={card.id}>
                    <Card
                      setId={setId!}
                      cardId={card.id}
                      frontText={card.front}
                      backText={card.back}
                      size="small"
                      customColor={
                        currentSet?.color ? currentSet.color : undefined
                      }
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </main>
    </>
  );
};

export default SetPage;
