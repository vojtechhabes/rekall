import { Link } from "react-router";
import Folder from "../components/design/Folder";
import Header from "../components/design/Header";
import Set from "../components/design/Set";
import Button from "../components/design/Button";

const FolderPage = () => {
  return (
    <>
      <Header title="My library" />
      <main className="normal-layout">
        <section className="fab">
          <Button icon="add" format="large" color="primary" />
        </section>

        <section className="folder-navigation">
          <nav>
            <ul className="folder-navigation__path-list">
              <li className="folder-navigation__path-item">
                <Link to="/">Home</Link>
              </li>
              <li className="folder-navigation__path-item">
                <Link to="/folder">Another folder</Link>
              </li>
            </ul>
          </nav>
          <div className="folder-navigation__title-container">
            <h2 className="heading heading--large folder-navigation__title">
              Example folder
            </h2>
            <Button icon="arrow_drop_down" format="small" color="background" />
          </div>
        </section>

        <section className="normal-layout__group">
          <h3 className="heading heading--medium">Folders</h3>

          <ul className="library-content-list">
            <li>
              <Folder name="Folder 1" link="/folder" />
            </li>
            <li>
              <Folder name="Folder 2" link="/folder" />
            </li>
            <li>
              <Folder name="Folder 3" link="/folder" />
            </li>
            <li>
              <Folder name="Folder 4" link="/folder" />
            </li>
            <li>
              <Folder name="Folder 5" link="/folder" />
            </li>
          </ul>

          <h3 className="heading heading--medium">Sets</h3>

          <ul className="library-content-list">
            <li>
              <Set
                name="Set 1"
                description="10 cards"
                actionButtonIcon="school"
                actionButtonLink="/set/learn"
                link="/set"
              />
            </li>
            <li>
              <Set
                name="Set 2"
                description="10 cards"
                actionButtonIcon="school"
                actionButtonLink="/set/learn"
                link="/set"
              />
            </li>
            <li>
              <Set
                name="Set 3"
                description="10 cards"
                actionButtonIcon="school"
                actionButtonLink="/set/learn"
                link="/set"
              />
            </li>
            <li>
              <Set
                name="Set 4"
                description="10 cards"
                actionButtonIcon="school"
                actionButtonLink="/set/learn"
                link="/set"
              />
            </li>
            <li>
              <Set
                name="Set 5"
                description="10 cards"
                actionButtonIcon="school"
                actionButtonLink="/set/learn"
                link="/set"
              />
            </li>
          </ul>
        </section>
      </main>
    </>
  );
};

export default FolderPage;
