import Button from "../components/design/Button";
import Card, { CardHandle } from "../components/design/Card";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import { useContent } from "../contexts/ContentContext";
import { ResponseSetDto } from "../dtos/setDtos";
import { ResponseCardDto } from "../dtos/cardDtos";
import useAsync from "../utils/useAsyncHook";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import confetti from "canvas-confetti";
import LoadingBox from "../components/design/LoadingBox";

gsap.registerPlugin(Draggable);

enum LearningMode {
  Sort,
  View,
}

const LearnSet = () => {
  const { setId } = useParams();
  const {
    sets,
    cards,
    fetchSet,
    fetchCards,
    fetchLearningState,
    updateLearningState,
    deleteLearningState,
  } = useContent();

  const [currentSet, setCurrentSet] = useState<ResponseSetDto | null>(
    sets.get(setId!) || null
  );
  const [currentCards, setCurrentCards] = useState<ResponseCardDto[] | null>(
    cards.get(setId!) || null
  );

  const cardRef = useRef<CardHandle>(null);

  const [queue, setQueue] = useState<ResponseCardDto[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [stillLearning, setStillLearning] = useState<ResponseCardDto[]>([]);
  const [learned, setLearned] = useState<ResponseCardDto[]>([]);
  const [actionsHistory, setActionsHistory] = useState<
    ("learned" | "stillLearning")[]
  >([]);
  const [actionsDisabled, setActionsDisabled] = useState(false);

  const [learningMode, setLearningMode] = useState(LearningMode.Sort);
  const [learningStateLoaded, setLearningStateLoaded] = useState(false);

  const handleFetchSet = useAsync(async () => {
    const set = await fetchSet(setId!);
    setCurrentSet(set);
  });

  const handleFetchCards = useAsync(async () => {
    const cards = await fetchCards(setId!);
    setCurrentCards(cards);
  });

  const handleFetchLearningState = useAsync(async () => {
    if (!currentCards) return;
    const state = await fetchLearningState(setId!);
    const mapIdsToCards = (ids: string[]) =>
      ids
        .map((id) => currentCards.find((c) => c.id === id))
        .filter(Boolean) as ResponseCardDto[];

    setQueue(mapIdsToCards(state.queue));
    setStillLearning(mapIdsToCards(state.stillLearning));
    setLearned(mapIdsToCards(state.learned));
    setActionsHistory(state.actionsHistory as ("learned" | "stillLearning")[]);
    setCurrentCardIndex(state.currentCardIndex);
    setLearningMode(state.learningMode);
    setLearningStateLoaded(true);
  });

  const handleNextCard = (animation: "left" | "right" = "right") => {
    animateCardOffScreen(animation);
    setActionsDisabled(true);
    setTimeout(() => {
      setCurrentCardIndex(currentCardIndex + 1);
      setActionsDisabled(false);
      if (
        currentCardIndex + 1 >= queue.length &&
        ((learningMode === LearningMode.Sort &&
          stillLearning.length === 0 &&
          animation === "right") ||
          learningMode === LearningMode.View)
      ) {
        handleConfetti();
      }
    }, 400);
  };

  const handlePreviousCard = (animation: "left" | "right" = "left") => {
    if (currentCardIndex > 0) {
      setActionsDisabled(true);
      animateCardOffScreen(animation);
      setTimeout(() => {
        setCurrentCardIndex(currentCardIndex - 1);
        setActionsDisabled(false);
      }, 400);
    }
  };

  const handleLearned = () => {
    setActionsHistory((prev) => [...prev, "learned"]);
    setLearned((prev) => [...prev, queue[currentCardIndex]]);
    handleNextCard("right");
  };

  const handleStillLearning = () => {
    setActionsHistory((prev) => [...prev, "stillLearning"]);
    setStillLearning((prev) => [...prev, queue[currentCardIndex]]);
    handleNextCard("left");
  };

  const handleResetLearning = () => {
    setActionsHistory([]);
    setStillLearning([]);
    setLearned([]);
    setQueue(currentCards!);
    setCurrentCardIndex(0);
    deleteLearningState(setId!).catch((err) =>
      console.error("Failed to reset learning state", err)
    );
  };

  const handleKeepLearning = () => {
    setActionsHistory([]);
    setQueue(stillLearning);
    setStillLearning([]);
    setCurrentCardIndex(0);
  };

  const handleChangeLearningMode = () => {
    handleResetLearning();
    setLearningMode(
      learningMode === LearningMode.Sort ? LearningMode.View : LearningMode.Sort
    );
  };

  const undoLastAction = () => {
    if (actionsHistory.length === 0) return;

    setActionsDisabled(true);

    const lastAction = actionsHistory[actionsHistory.length - 1];

    const direction = lastAction === "learned" ? "right" : "left";

    if (!cardRef.current?.element) return;

    gsap.to(cardRef.current.element, {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 0.8,
      opacity: 0,
      duration: 0.2,
      ease: "power1.inOut",
      onComplete: () => {
        if (!cardRef.current?.element) return;
        const xOffset =
          direction === "right" ? window.innerWidth : -window.innerWidth;
        gsap.set(cardRef.current.element, {
          x: xOffset,
          y: 50,
          rotation: direction === "right" ? 40 : -40,
          scale: 1,
          opacity: 1,
          onComplete: () => {
            if (!cardRef.current?.element) return;
            gsap.to(cardRef.current.element, {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 0.4,
              onComplete: () => {
                setActionsDisabled(false);
              },
            });
          },
        });
      },
    });

    setTimeout(() => {
      setCurrentCardIndex(currentCardIndex - 1);
      if (lastAction === "learned") {
        setLearned((prev) => prev.slice(0, -1));
      } else if (lastAction === "stillLearning") {
        setStillLearning((prev) => prev.slice(0, -1));
      }
      setActionsHistory((prev) => prev.slice(0, -1));
    }, 200);
  };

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
    if (
      currentCards &&
      !learningStateLoaded &&
      !handleFetchLearningState.loading
    ) {
      handleFetchLearningState.execute();
    }
  }, [currentCards, learningStateLoaded]);

  useEffect(() => {
    if (!learningStateLoaded || !currentCards) return;

    const timer = setTimeout(() => {
      updateLearningState(setId!, {
        queue: queue.map((c) => c.id),
        currentCardIndex,
        stillLearning: stillLearning.map((c) => c.id),
        learned: learned.map((c) => c.id),
        actionsHistory,
        learningMode,
      }).catch((err) => console.error("Failed to save learning state", err));
    }, 500);

    return () => clearTimeout(timer);
  }, [
    queue,
    currentCardIndex,
    stillLearning,
    learned,
    actionsHistory,
    learningMode,
    learningStateLoaded,
  ]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        actionsDisabled ||
        queue.length === 0 ||
        currentCardIndex >= queue.length
      ) {
        return;
      }

      if (
        ["ArrowLeft", "ArrowRight", "KeyZ", "KeyY", "Space"].includes(
          event.code
        )
      ) {
        event.preventDefault();
      }

      switch (event.code) {
        case "ArrowLeft":
          if (learningMode === LearningMode.Sort) {
            handleStillLearning();
          } else {
            if (currentCardIndex > 0) {
              handlePreviousCard();
            }
          }
          break;
        case "ArrowRight":
          if (learningMode === LearningMode.Sort) {
            handleLearned();
          } else {
            handleNextCard();
          }
          break;
        case "KeyZ":
          if (event.ctrlKey || event.metaKey) {
            undoLastAction();
          }
          break;
        case "KeyY":
          if (event.ctrlKey || event.metaKey) {
            if (actionsHistory.length > 0) {
              undoLastAction();
            }
          }
          break;
        case "Space":
          cardRef.current?.flip();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [actionsDisabled, queue, currentCardIndex, learningMode]);

  const animateCardOffScreen = (direction: "left" | "right") => {
    if (!cardRef.current?.element) return;

    const xOffset =
      direction === "right" ? window.innerWidth : -window.innerWidth;
    gsap.to(cardRef.current.element, {
      x: xOffset,
      opacity: 0,
      duration: 0.4,
      y: 50,
      rotation: direction === "right" ? 40 : -40,
      onComplete: function () {
        if (!cardRef.current?.element) return;
        gsap.set(cardRef.current.element, {
          x: 0,
          y: 0,
          rotation: 0,
        });
      },
    });
  };

  const animateEntrance = () => {
    if (!cardRef.current?.element) return;

    gsap.set(cardRef.current.element, {
      opacity: 0,
      scale: 0.8,
    });

    gsap.to(cardRef.current.element, {
      opacity: 1,
      scale: 1,
      duration: 0.4,
      ease: "back.out(1.7)",
    });
  };

  const handleConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.85 },
    });
  };

  useEffect(() => {
    if (!cardRef.current?.element || queue.length === 0) return;

    const draggableInstance = Draggable.create(cardRef.current.element, {
      bounds: {
        minX: -window.innerWidth,
        maxX: window.innerWidth,
        minY: -window.innerHeight,
        maxY: window.innerHeight,
      },
      inertia: true,
      onDragEnd: function () {
        const threshold = 150;
        if (this.endX > threshold) {
          if (learningMode === LearningMode.Sort) {
            handleLearned();
          } else {
            handleNextCard();
          }
        } else if (this.endX < -threshold) {
          if (learningMode === LearningMode.Sort) {
            handleStillLearning();
          } else {
            if (currentCardIndex > 0) {
              handlePreviousCard();
            } else {
              if (cardRef.current?.element) {
                gsap.to(cardRef.current.element, {
                  x: 0,
                  y: 0,
                  duration: 0.2,
                  rotation: 0,
                  opacity: 1,
                });
              }
            }
          }
        } else {
          if (cardRef.current?.element) {
            gsap.to(cardRef.current.element, {
              x: 0,
              y: 0,
              duration: 0.2,
              rotation: 0,
              opacity: 1,
            });
          }
        }
      },
      onDrag: function () {
        const rotation = this.x / 10;
        const opacity = 1 - Math.abs(this.x / window.innerWidth);
        if (cardRef.current?.element) {
          gsap.to(cardRef.current.element, {
            rotation,
            duration: 0.1,
            opacity,
          });
        }
      },
    });

    animateEntrance();

    return () => {
      draggableInstance[0].kill();
    };
  }, [currentCardIndex, queue]);
  return (
    <>
      {(handleFetchSet.loading ||
        handleFetchCards.loading ||
        handleFetchLearningState.loading ||
        (currentCards && !learningStateLoaded)) && (
        <LoadingBox message="Loading set and cards..." />
      )}

      {(handleFetchSet.error ||
        handleFetchCards.error ||
        handleFetchLearningState.error) && (
        <main className="normal-layout">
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
        </main>
      )}

      {currentCards && queue.length === 0 && learningStateLoaded && (
        <main className="normal-layout">
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">The set is empty</h2>
            <p className="note">
              There are no cards in this set to learn. You can add some by
              clicking the button below.
            </p>
            <section className="actions">
              <Button
                icon="edit"
                format="normal"
                color="primary"
                label="Edit set"
                to={`/set/${setId}/edit`}
                tabIndex={-1}
              />
            </section>
          </article>
        </main>
      )}

      {currentCards && queue.length > 0 && learningStateLoaded && (
        <main className="learn-layout">
          <section className="learn-layout__progress-container">
            <div className="learn-layout__progress">
              <div
                className="learn-layout__progress-bar"
                style={{
                  width: `${
                    (Math.abs(queue.length - currentCards.length) +
                      currentCardIndex) /
                    (currentCards.length / 100)
                  }%`,
                }}
              ></div>
            </div>
            <p className="learn-layout__progress-text">
              {Math.min(
                Math.abs(queue.length - currentCards.length) +
                  currentCardIndex +
                  1,
                currentCards.length
              )}
              /{currentCards.length}
            </p>
          </section>
          {currentCardIndex >= queue.length ? (
            <article className="learn-layout__box">
              {learningMode === LearningMode.View ||
              stillLearning.length === 0 ? (
                <>
                  <h2 className="heading heading--medium">Great job!</h2>
                  <p className="note">
                    You have learned all {currentCards.length} cards in this
                    set.
                  </p>
                  <section className="actions">
                    <Button
                      icon="refresh"
                      format="normal"
                      color="primary"
                      label="Learn again"
                      onClick={handleResetLearning}
                      tabIndex={-1}
                    />
                  </section>
                </>
              ) : (
                <>
                  <h2 className="heading heading--medium">Almost there!</h2>
                  <p className="note">
                    You have learned {learned.length} cards and still need to
                    learn {stillLearning.length} cards.
                  </p>
                  <section className="actions">
                    <Button
                      icon="refresh"
                      format="normal"
                      color="background"
                      onClick={handleResetLearning}
                      tabIndex={-1}
                    />
                    <Button
                      icon="arrow_forward"
                      format="normal"
                      color="primary"
                      label="Keep learning"
                      onClick={handleKeepLearning}
                      tabIndex={-1}
                    />
                  </section>
                </>
              )}
            </article>
          ) : (
            <>
              <Card
                cardId={queue[currentCardIndex].id}
                frontText={queue[currentCardIndex].front}
                backText={queue[currentCardIndex].back}
                setId={setId!}
                size="large"
                ref={cardRef}
                customColor={currentSet?.color ? currentSet.color : undefined}
              />
              <section className="learn-layout__actions">
                <Button
                  icon="undo"
                  format="normal"
                  color="background"
                  onClick={undoLastAction}
                  disabled={actionsDisabled || actionsHistory.length === 0}
                  style={{
                    visibility:
                      learningMode === LearningMode.Sort ? "visible" : "hidden",
                  }}
                  tabIndex={-1}
                />
                <section className="learn-layout__card-actions">
                  {learningMode === LearningMode.View ? (
                    <>
                      <Button
                        icon="arrow_back"
                        format="normal"
                        color="container"
                        onClick={() => handlePreviousCard()}
                        disabled={currentCardIndex === 0 || actionsDisabled}
                        tabIndex={-1}
                      />
                      <Button
                        icon={
                          currentCardIndex === queue.length - 1
                            ? "done"
                            : "arrow_forward"
                        }
                        format="normal"
                        color="container"
                        onClick={() => handleNextCard()}
                        disabled={actionsDisabled}
                        tabIndex={-1}
                      />
                    </>
                  ) : (
                    <>
                      <p className="note">{stillLearning.length}</p>
                      <Button
                        icon="close"
                        format="normal"
                        color="danger"
                        onClick={handleStillLearning}
                        disabled={actionsDisabled}
                        tabIndex={-1}
                      />
                      <Button
                        icon="done"
                        format="normal"
                        color="success"
                        onClick={handleLearned}
                        disabled={actionsDisabled}
                        tabIndex={-1}
                      />
                      <p className="note">{learned.length}</p>
                    </>
                  )}
                </section>

                <Button
                  icon={
                    learningMode === LearningMode.Sort
                      ? "filter_list"
                      : "filter_list_off"
                  }
                  format="normal"
                  color="background"
                  onClick={handleChangeLearningMode}
                  disabled={actionsDisabled}
                  tabIndex={-1}
                />
              </section>
            </>
          )}
        </main>
      )}
    </>
  );
};

export default LearnSet;
