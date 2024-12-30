import Folder from "../components/design/Folder";
import Set from "../components/design/Set";

const FolderPage = () => {
  return (
    <>
      <div className="folder-navigation">
        <nav>
          <ul className="folder-navigation__path-list">
            <li className="folder-navigation__path-item">
              <a href="/">Dashboard</a>
            </li>
            <li className="folder-navigation__path-item">
              <a href="/folder">Another folder</a>
            </li>
          </ul>
        </nav>
        <div className="folder-navigation__title-container">
          <h2 className="heading heading--large folder-navigation__title">
            Example folder
          </h2>
          <button className="button button--background button--small-icon">
            <i className="material-symbols-rounded">arrow_drop_down</i>
          </button>
        </div>
      </div>

      <div className="normal-layout__section">
        <h3 className="heading heading--medium">Folders</h3>

        <ul className="library-content-list">
          <li>
            <Folder
              name="Folder 1"
              detailsButtonAction={() => {}}
              link="/folder"
            />
          </li>
          <li>
            <Folder
              name="Folder 2"
              detailsButtonAction={() => {}}
              link="/folder"
            />
          </li>
          <li>
            <Folder
              name="Folder 3"
              detailsButtonAction={() => {}}
              link="/folder"
            />
          </li>
          <li>
            <Folder
              name="Folder 4"
              detailsButtonAction={() => {}}
              link="/folder"
            />
          </li>
          <li>
            <Folder
              name="Folder 5"
              detailsButtonAction={() => {}}
              link="/folder"
            />
          </li>
        </ul>

        <h3 className="heading heading--medium">Sets</h3>

        <ul className="library-content-list">
          <li>
            <Set
              name="Set 1"
              description="10 cards"
              actionButtonIcon="school"
              actionButtonLink="/edit"
              detailsButtonAction={() => {}}
              link="/set"
            />
          </li>
          <li>
            <Set
              name="Set 2"
              description="10 cards"
              actionButtonIcon="school"
              actionButtonLink="/edit"
              detailsButtonAction={() => {}}
              link="/set"
            />
          </li>
          <li>
            <Set
              name="Set 3"
              description="10 cards"
              actionButtonIcon="school"
              actionButtonLink="/edit"
              detailsButtonAction={() => {}}
              link="/set"
            />
          </li>
          <li>
            <Set
              name="Set 4"
              description="10 cards"
              actionButtonIcon="school"
              actionButtonLink="/edit"
              detailsButtonAction={() => {}}
              link="/set"
            />
          </li>
          <li>
            <Set
              name="Set 5"
              description="10 cards"
              actionButtonIcon="school"
              actionButtonLink="/edit"
              detailsButtonAction={() => {}}
              link="/set"
            />
          </li>
        </ul>
      </div>
    </>
  );
};

export default FolderPage;
