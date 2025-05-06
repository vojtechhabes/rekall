import Button from "../components/design/Button";
import Header from "../components/design/Header";
import { useEffect, useRef, useState, useCallback } from "react";
import { useParams } from "react-router";
import { useContent } from "../contexts/ContentContext";
import { ResponseSetDto } from "../dtos/setDtos";
import useAsync from "../utils/useAsyncHook";
import { ResponseCardDto, UpdateCardDto } from "../dtos/cardDtos";
import Modal, { ModalHandle } from "../components/design/Modal";
import Textarea from "../components/design/Textarea";

const EditSet = () => {
  const { setId } = useParams();
  const { sets, cards, fetchSet, fetchCards, createCard, updateCard } =
    useContent();

  const newCardModalRef = useRef<ModalHandle>(null);

  const [currentSet, setCurrentSet] = useState<ResponseSetDto | null>(
    sets.get(setId!) || null
  );
  const [currentCards, setCurrentCards] = useState<ResponseCardDto[] | null>(
    cards.get(setId!) || null
  );
  const [addOrder, setAddOrder] = useState<number | null>(null);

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

  const handleCreateCard = useAsync(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const front = formData.get("front") as string;
      const back = formData.get("back") as string;

      await createCard(setId!, { front, back, order: addOrder || undefined });

      newCardModalRef.current?.close();
    },
    {
      successMessage: "Card created",
      loadingMessage: "Creating card...",
    }
  );

  const handleUpdateCard = useAsync(
    async (cardId: string, data: UpdateCardDto) => {
      await updateCard(setId!, cardId, data);
    }
  );

  const handleDebounceUpdateCard = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>, cardId: string) => {
      const value = e.currentTarget.value;
      const name = e.currentTarget.name;

      if (!debounceTimeouts.current.has(cardId)) {
        debounceTimeouts.current.set(cardId, new Map());
      }

      const cardMap = debounceTimeouts.current.get(cardId)!;
      const existingTimeout = cardMap.get(name);

      if (existingTimeout) clearTimeout(existingTimeout);

      const timeoutId = setTimeout(() => {
        handleUpdateCard.execute(cardId, { [name]: value });
        cardMap.delete(name);
        if (cardMap.size === 0) debounceTimeouts.current.delete(cardId);
      }, 1000);

      cardMap.set(name, timeoutId);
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
      <Header title={currentSet?.name} backLink={`/set/${setId}`} />
      <main className="normal-layout">
        <section className="fab">
          <Modal
            activator={<Button icon="add" format="large" color="primary" />}
            ref={newCardModalRef}
          >
            <h2 className="heading heading--medium">Add card</h2>
            <p className="note">Enter the front and back of the card.</p>
            <form
              className="form"
              onSubmit={(e) => {
                setAddOrder(null);
                handleCreateCard.execute(e);
              }}
            >
              <Textarea label="Front" name="front" required />
              <Textarea label="Back" name="back" required />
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
        </section>

        {(handleFetchSet.loading || handleFetchCards.loading) && (
          <article className="normal-layout__group">
            <p className="note">Loading...</p>
          </article>
        )}

        {(handleFetchSet.error || handleFetchCards.error) && (
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">Something went wrong</h2>
            {handleFetchSet.error && (
              <p className="note">{handleFetchSet.error.message}</p>
            )}
            {handleFetchCards.error && (
              <p className="note">{handleFetchCards.error.message}</p>
            )}
          </article>
        )}

        {currentCards && (
          <section className="normal-layout__group">
            {currentCards.length === 0 ? (
              <p className="note">There are no cards here.</p>
            ) : (
              <ul className="cards-edit-list">
                {currentCards.map((card, index) => (
                  <li key={card.id}>
                    <article className="cards-edit-list__card">
                      <Textarea
                        label="Front"
                        defaultValue={card.front}
                        name="front"
                        onChange={(e) => handleDebounceUpdateCard(e, card.id)}
                      />
                      <Textarea
                        label="Back"
                        defaultValue={card.back}
                        name="back"
                        onChange={(e) => handleDebounceUpdateCard(e, card.id)}
                      />
                      <section className="cards-edit-list__actions">
                        <Button
                          format="normal"
                          color="secondary"
                          icon="delete"
                        />
                        <Button
                          format="normal"
                          color="secondary"
                          icon="drag_indicator"
                        />
                      </section>
                      <button
                        className="button button--primary button--small cards-edit-list__add-card"
                        onClick={() => {
                          setAddOrder(index + 1);
                          newCardModalRef.current?.open();
                        }}
                      >
                        <i className="material-symbols-rounded button__icon">
                          add
                        </i>
                      </button>
                    </article>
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

export default EditSet;
