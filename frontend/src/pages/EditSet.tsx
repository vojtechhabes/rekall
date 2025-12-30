import Button from "../components/design/Button";
import { useEffect, useRef, useState, useCallback } from "react";
import { useParams } from "react-router";
import { useContent } from "../contexts/ContentContext";
import { ResponseSetDto } from "../dtos/setDtos";
import useAsync from "../utils/useAsyncHook";
import { ResponseCardDto, UpdateCardDto } from "../dtos/cardDtos";
import Modal, { ModalHandle } from "../components/design/Modal";
import Tiptap from "../components/Tiptap";
import { DndContext } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import SortableCard from "../components/design/SortableCard";
import LoadingBox from "../components/design/LoadingBox";
import useStaggerAnimation from "../hooks/useStaggerAnimation";
import { createPortal } from "react-dom";

const EditSet = () => {
  const { setId } = useParams();
  const {
    sets,
    cards,
    fetchSet,
    fetchCards,
    createCard,
    updateCard,
    deleteCard,
  } = useContent();

  const newCardModalRef = useRef<ModalHandle>(null);
  const deleteCardModalRef = useRef<ModalHandle>(null);

  const [currentSet, setCurrentSet] = useState<ResponseSetDto | null>(
    sets.get(setId!) || null
  );
  const [currentCards, setCurrentCards] = useState<ResponseCardDto[] | null>(
    cards.get(setId!) || null
  );
  const [addOrder, setAddOrder] = useState<number | null>(null);
  const [cardToDelete, setCardToDelete] = useState<string | null>(null);
  const [cardFront, setCardFront] = useState("<p></p>");
  const [cardBack, setCardBack] = useState("<p></p>");

  const { containerRef: cardsRef } = useStaggerAnimation([!!currentCards]);

  const debounceTimeouts = useRef<
    Map<string, Map<string, ReturnType<typeof setTimeout>>>
  >(new Map());

  const handleFetchSet = useAsync(async () => {
    const set = await fetchSet(setId!);
    setCurrentSet(set);
  });

  const handleFetchCards = useAsync(async () => {
    const cards = await fetchCards(setId!);
    setCurrentCards(cards);
  });

  const confirmDeleteCard = (cardId: string) => {
    setCardToDelete(cardId);
    deleteCardModalRef.current?.open();
  };

  const executeDeleteCard = async () => {
    if (cardToDelete) {
      await handleDeleteCard.execute(cardToDelete);
      setCardToDelete(null);
      deleteCardModalRef.current?.close();
    }
  };

  const handleCreateCard = useAsync(
    async () => {
      const newCard = await createCard(setId!, {
        front: cardFront,
        back: cardBack,
        order: addOrder || undefined,
      });

      setCardFront("<p></p>");
      setCardBack("<p></p>");
      newCardModalRef.current?.close();
    },
    {
      successMessage: "Card created",
      loadingMessage: "Creating card...",
    }
  );

  const handleDeleteCard = useAsync(
    async (cardId: string) => {
      await deleteCard(setId!, cardId);
    },
    {
      successMessage: "Card deleted",
      loadingMessage: "Deleting card...",
    }
  );

  const handleUpdateCard = useAsync(
    async (cardId: string, data: UpdateCardDto) => {
      await updateCard(setId!, cardId, data);
    }
  );

  const handleDebounceUpdateCard = useCallback(
    (cardId: string, type: "front" | "back", value: string) => {
      if (!debounceTimeouts.current.has(cardId)) {
        debounceTimeouts.current.set(cardId, new Map());
      }

      const cardMap = debounceTimeouts.current.get(cardId)!;
      const existingTimeout = cardMap.get(type);

      if (existingTimeout) clearTimeout(existingTimeout);

      const timeoutId = setTimeout(() => {
        handleUpdateCard.execute(cardId, { [type]: value });
        cardMap.delete(type);
        if (cardMap.size === 0) debounceTimeouts.current.delete(cardId);
      }, 1000);

      cardMap.set(type, timeoutId);
    },
    []
  );

  useEffect(() => {
    setCurrentSet(sets.get(setId!) || null);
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

  useEffect(() => {
    return () => {
      debounceTimeouts.current.forEach((fieldMap) =>
        fieldMap.forEach(clearTimeout)
      );
      debounceTimeouts.current.clear();
    };
  }, []);

  return (
    <>
      <main className="normal-layout">
        {createPortal(
          <section className="fab">
            <Modal
              activator={<Button icon="add" format="large" color="primary" />}
              ref={newCardModalRef}
            >
              <h2 className="heading heading--medium">Add card</h2>
              <section className="form">
                <Tiptap
                  label="Front"
                  value={cardFront}
                  onChange={setCardFront}
                />
                <Tiptap label="Back" value={cardBack} onChange={setCardBack} />
                <section className="actions">
                  <Button
                    format="normal"
                    color="primary"
                    label="Save"
                    icon="done"
                    onClick={handleCreateCard.execute}
                    disabled={handleCreateCard.loading}
                  />
                </section>
              </section>
            </Modal>
            <Modal ref={deleteCardModalRef}>
              <h2 className="heading heading--medium">Delete card</h2>
              <p className="note">Are you sure you want to delete this card?</p>
              <section className="actions">
                <Button
                  format="normal"
                  color="danger"
                  label="Confirm"
                  icon="delete"
                  onClick={executeDeleteCard}
                  disabled={handleDeleteCard.loading}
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
                While fetching card in this set:{" "}
                {handleFetchCards.error.message}
              </p>
            )}
          </article>
        )}

        {currentCards && (
          <section className="normal-layout__group">
            {currentCards.length === 0 ? (
              <p className="note">There are no cards here. 😢</p>
            ) : (
              <ul className="cards-edit-list" ref={cardsRef}>
                <DndContext
                  onDragEnd={(e) => {
                    const { active, over } = e;
                    if (active.id !== over?.id) {
                      const newIndex = currentCards.findIndex(
                        (card) => card.id === over?.id
                      );
                      if (newIndex === -1) return;

                      const updatedCards = [...currentCards];
                      const draggedCard = updatedCards.splice(
                        currentCards.findIndex((card) => card.id === active.id),
                        1
                      )[0];

                      updatedCards.splice(newIndex, 0, draggedCard);
                      setCurrentCards(updatedCards);
                      handleUpdateCard.execute(active.id as string, {
                        order: newIndex,
                      });
                    }
                  }}
                >
                  <SortableContext items={currentCards.map((card) => card.id)}>
                    {currentCards.map((card, index) => (
                      <SortableCard
                        key={card.id}
                        id={card.id}
                        front={card.front}
                        back={card.back}
                        index={index}
                        onUpdate={handleDebounceUpdateCard}
                        onDelete={() => {
                          confirmDeleteCard(card.id);
                        }}
                        onAddAfter={() => {
                          setAddOrder(index + 1);
                          newCardModalRef.current?.open();
                        }}
                      />
                    ))}
                  </SortableContext>
                </DndContext>
              </ul>
            )}
          </section>
        )}
      </main>
    </>
  );
};

export default EditSet;
