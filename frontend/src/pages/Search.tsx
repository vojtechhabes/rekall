import Card from "../components/design/Card";
import Set from "../components/design/Set";
import { useSearchParams } from "react-router";
import { useContent } from "../contexts/ContentContext";
import { ResponseContentSearchDto } from "../dtos/contentSearchDtos";
import { useEffect, useState } from "react";
import useAsync from "../utils/useAsyncHook";
import LoadingBox from "../components/design/LoadingBox";
import Input from "../components/design/Input";
import Button from "../components/design/Button";
import useStaggerAnimation, {
  calculateSequentialDelay,
} from "../hooks/useStaggerAnimation";

const Search = () => {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState<ResponseContentSearchDto | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>(
    searchParams.get("query") || ""
  );
  const { searchCards } = useContent();

  const uniqueSets = results?.cards
    ? Array.from(
        new Map(results.cards.map((card) => [card.set.id, card.set])).values()
      )
    : [];

  const { containerRef: resultsRef } = useStaggerAnimation([
    !!uniqueSets.length,
  ]);
  const { containerRef: cardsRef } = useStaggerAnimation(
    [!!results?.cards.length],
    {
      startDelay: calculateSequentialDelay(uniqueSets.length),
    }
  );

  const handleFetchResults = useAsync(async () => {
    const content = await searchCards(searchParams.get("query")!);
    setResults(content);
  });

  useEffect(() => {
    setResults(null);
    if (searchParams.get("query") && searchParams.get("query")!.length >= 3) {
      handleFetchResults.execute();
    }
  }, [searchParams]);

  return (
    <>
      <main className="normal-layout">
        <section className="search-bar">
          <Input
            name="query"
            icon="search"
            type="text"
            placeholder="Ask about your content..."
            autoFocus
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
            }}
          />
          <Button
            icon="search"
            format="normal"
            color="primary"
            to={`/search?query=${searchQuery.trim() || ""}`}
          />
        </section>
        {handleFetchResults.loading && (
          <LoadingBox message="Loading results..." />
        )}
        {handleFetchResults.error && (
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">Something went wrong</h2>
            <p className="note">
              While fetching search results: {handleFetchResults.error.message}
            </p>
          </article>
        )}
        {!handleFetchResults.loading &&
          !handleFetchResults.error &&
          results && (
            <>
              {results.cards.length === 0 && (
                <p className="note">No results found for your question. 😢</p>
              )}
              {results.cards.length > 0 && (
                <>
                  <section className="normal-layout__box">
                    <h2 className="heading heading--medium">Quick answer</h2>
                    <p>{results.quickAnswer}</p>
                  </section>

                  <section className="normal-layout__group">
                    <h2 className="heading heading--small">Sets</h2>
                    <ul className="library-content-list" ref={resultsRef}>
                      {Array.from(
                        new Map(
                          results.cards.map((card) => [card.set.id, card.set])
                        ).values()
                      ).map((set) => (
                        <li key={set.id}>
                          <Set
                            name={set.name}
                            actionButtonIcon="school"
                            actionButtonLink={`/set/${set.id}/learn`}
                            link={`/set/${set.id}`}
                            customColor={set?.color ?? undefined}
                          />
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="normal-layout__group">
                    <h2 className="heading heading--small">Cards</h2>
                    <ul className="cards-list" ref={cardsRef}>
                      {results.cards.map((card) => (
                        <li key={card.id}>
                          <Card
                            setId={card.set.id}
                            cardId={card.id}
                            frontText={card.front}
                            backText={card.back}
                            description={card.set.name}
                            size="small"
                            linkToSet
                            editable={false}
                            customColor={card.set.color ?? undefined}
                          />
                        </li>
                      ))}
                    </ul>
                  </section>
                </>
              )}
            </>
          )}
      </main>
    </>
  );
};

export default Search;
