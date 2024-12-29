import Folder from "../components/design/Folder";
import Set from "../components/design/Set";

const Dashboard = () => {
  return (
    <>
      <section className="normal-layout__section">
        <h2 className="heading heading--large">Suggested sets</h2>

        <ul className="library-content-list">
          <li>
            <Set
              name="Set 1"
              description="In Folder 1"
              actionButtonIcon="school"
              actionButtonLink="/edit"
              detailsButtonAction={() => {}}
              link="/set"
            />
          </li>
          <li>
            <Set
              name="Set 2"
              description="In Folder 1"
              actionButtonIcon="school"
              actionButtonLink="/edit"
              detailsButtonAction={() => {}}
              link="/set"
            />
          </li>
          <li>
            <Set
              name="Set 3"
              description="In Folder 1"
              actionButtonIcon="school"
              actionButtonLink="/edit"
              detailsButtonAction={() => {}}
              link="/set"
            />
          </li>
        </ul>
      </section>

      <section className="normal-layout__section">
        <h2 className="heading heading--large">My library</h2>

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
      </section>
    </>
  );
};

export default Dashboard;
