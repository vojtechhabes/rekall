import Card from "../components/design/Card";
import Header from "../components/design/Header";
import Set from "../components/design/Set";
import { useSearchParams } from "react-router";
import { useContent } from "../contexts/ContentContext";
import { SearchResponseCardDto } from "../dtos/cardDtos";
import { useEffect, useState } from "react";
import useAsync from "../utils/useAsyncHook";

const Search = () => {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState<SearchResponseCardDto[] | null>(null);
  const { searchCards } = useContent();

  const handleFetchResults = useAsync(async () => {
    const content = await searchCards(searchParams.get("query")!);
    setResults(content);
  });

  useEffect(() => {
    if (searchParams.get("query")) {
      handleFetchResults.execute();
    } else {
      setResults([]);
    }
  }, [searchParams]);

  return (
    <>
      <Header title="Search" backLink="/" />
      <main className="normal-layout">
        {handleFetchResults.loading && (
          <article className="normal-layout__group">
            <p className="note">Loading...</p>
          </article>
        )}
        {handleFetchResults.error && (
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">Something went wrong</h2>
            <p className="note">
              While fetching search results:
              {handleFetchResults.error.message}
            </p>
          </article>
        )}
        {results && results.length === 0 && (
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">No results found</h2>
            <p className="note">
              No cards or sets matched your search query. Try a different term.
            </p>
          </article>
        )}
        {results && results.length > 0 && (
          <section className="normal-layout__group">
            <h2 className="heading heading--medium">Cards</h2>

            <ul className="cards-list">
              {results.map((card) => (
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
                  />
                </li>
              ))}
            </ul>

            <h2 className="heading heading--medium">Sets</h2>

            <ul className="library-content-list">
              {Array.from(
                new Map(results.map((card) => [card.set.id, card.set])).values()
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
        )}
      </main>
    </>
  );
};

export default Search;
