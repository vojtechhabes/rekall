import Folder from "../components/design/Folder";
import Set from "../components/design/Set";

const Dashboard = () => {
  return (
    <>
      <h2 className="heading heading--large">My library</h2>

      <h3 className="heading heading--medium">Folders</h3>

      <ul className="library-content-list">
        <li>
          <Folder name="Folder 1" detailsButtonAction={() => {}} />
        </li>
        <li>
          <Folder name="Folder 2" detailsButtonAction={() => {}} />
        </li>
        <li>
          <Folder name="Folder 3" detailsButtonAction={() => {}} />
        </li>
        <li>
          <Folder name="Folder 4" detailsButtonAction={() => {}} />
        </li>
        <li>
          <Folder name="Folder 5" detailsButtonAction={() => {}} />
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
          />
        </li>
        <li>
          <Set
            name="Set 2"
            description="10 cards"
            actionButtonIcon="school"
            actionButtonLink="/edit"
            detailsButtonAction={() => {}}
          />
        </li>
        <li>
          <Set
            name="Set 3"
            description="10 cards"
            actionButtonIcon="school"
            actionButtonLink="/edit"
            detailsButtonAction={() => {}}
          />
        </li>
        <li>
          <Set
            name="Set 4"
            description="10 cards"
            actionButtonIcon="school"
            actionButtonLink="/edit"
            detailsButtonAction={() => {}}
          />
        </li>
        <li>
          <Set
            name="Set 5"
            description="10 cards"
            actionButtonIcon="school"
            actionButtonLink="/edit"
            detailsButtonAction={() => {}}
          />
        </li>
      </ul>
    </>
  );
};

export default Dashboard;
