import Folder from "../components/design/Folder";
import Header from "../components/design/Header";
import Set from "../components/design/Set";

const Search = () => {
  return (
    <>
      <Header title="Search" backLink="/" />
      <main className="normal-layout">
        <section className="normal-layout__group">
          <p className="note">“Jaké je časové vymezení romantismu?”</p>

          <article className="normal-layout__box">
            <h2 className="heading heading--medium">Quick answer</h2>
            <p>
              Romantismus byl umělecký a kulturní směr, který se rozvíjel
              především na konci 18. století a v první polovině 19. století.
            </p>
          </article>
        </section>

        <section className="normal-layout__group">
          <h2 className="heading heading--large">Relevant content</h2>

          <h2 className="heading heading--medium">Sets</h2>

          <ul className="library-content-list">
            <li>
              <Set
                name="Set 1"
                description="In Folder 1"
                actionButtonIcon="school"
                actionButtonLink="/set/learn"
                link="/set"
              />
            </li>
            <li>
              <Set
                name="Set 2"
                description="In Folder 1"
                actionButtonIcon="school"
                actionButtonLink="/set/learn"
                link="/set"
              />
            </li>
            <li>
              <Set
                name="Set 3"
                description="In Folder 1"
                actionButtonIcon="school"
                actionButtonLink="/set/learn"
                link="/set"
              />
            </li>
          </ul>

          <h2 className="heading heading--medium">Folders</h2>

          <ul className="library-content-list">
            <li>
              <Folder name="Folder 1" link="/folder" />
            </li>
            <li>
              <Folder name="Folder 2" link="/folder" />
            </li>
          </ul>
        </section>
      </main>
    </>
  );
};

export default Search;
