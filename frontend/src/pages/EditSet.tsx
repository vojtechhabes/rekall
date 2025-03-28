import Button from "../components/design/Button";
import Header from "../components/design/Header";
import TextareaAutosize from "react-textarea-autosize";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useContent } from "../contexts/ContentContext";
import { ResponseSetDto } from "../dtos/setDtos";
import useAsync from "../utils/useAsyncHook";
import { ResponseCardDto } from "../dtos/cardDtos";

const EditSet = () => {
  const { setId } = useParams();
  const { sets, cards, fetchSet, fetchCards } = useContent();

  const [currentSet, setCurrentSet] = useState<ResponseSetDto | null>(
    sets.get(setId!) || null
  );
  const [currentCards, setCurrentCards] = useState<ResponseCardDto[] | null>(
    cards.get(setId!) || null
  );

  const handleFetchSet = useAsync(async () => {
    const set = await fetchSet(setId!);
    setCurrentSet(set);
  });

  const handleFetchCards = useAsync(async () => {
    const cards = await fetchCards(setId!);
    setCurrentCards(cards);
  });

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

  return (
    <>
      <Header title={currentSet?.name} backLink={`/set/${setId}`} />
      <main className="normal-layout">
        <section className="fab">
          <Button icon="add" format="large" color="primary" />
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
                {currentCards.map((card) => (
                  <li key={card.id}>
                    <article className="cards-edit-list__card">
                      <section className="cards-edit-list__textarea-container">
                        <label className="cards-edit-list__label">Front</label>
                        <TextareaAutosize
                          className="cards-edit-list__textarea"
                          minRows={3}
                          defaultValue={card.front}
                        />
                      </section>
                      <section className="cards-edit-list__textarea-container">
                        <label className="cards-edit-list__label">Back</label>
                        <TextareaAutosize
                          className="cards-edit-list__textarea"
                          minRows={3}
                          defaultValue={card.back}
                        />
                      </section>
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
