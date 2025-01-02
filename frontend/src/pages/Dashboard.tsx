import Button from "../components/design/Button";
import Folder from "../components/design/Folder";
import Header from "../components/design/Header";
import Set from "../components/design/Set";

const Dashboard = () => {
  return (
    <>
      <Header title="Home" />
      <main className="normal-layout">
        <section className="fab">
          <Button icon="add" format="large" color="primary" />
        </section>

        <section className="normal-layout__group">
          <h2 className="heading heading--large">Recent sets</h2>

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
        </section>

        <section className="normal-layout__group">
          <h2 className="heading heading--large">My library</h2>

          <h3 className="heading heading--medium">Folders</h3>

          <ul className="library-content-list">
            <li>
              <Folder name="Folder 1" link="/folder" customColor="red" />
            </li>
            <li>
              <Folder name="Folder 2" link="/folder" customColor="orange" />
            </li>
            <li>
              <Folder name="Folder 3" link="/folder" customColor="yellow" />
            </li>
            <li>
              <Folder name="Folder 4" link="/folder" customColor="green" />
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
                customColor="aqua"
              />
            </li>
            <li>
              <Set
                name="Set 2"
                description="10 cards"
                actionButtonIcon="school"
                actionButtonLink="/set/learn"
                link="/set"
                customColor="dodgerblue"
              />
            </li>
            <li>
              <Set
                name="Set 3"
                description="10 cards"
                actionButtonIcon="school"
                actionButtonLink="/set/learn"
                link="/set"
                customColor="purple"
              />
            </li>
            <li>
              <Set
                name="Set 4"
                description="10 cards"
                actionButtonIcon="school"
                actionButtonLink="/set/learn"
                link="/set"
                customColor="deeppink"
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

export default Dashboard;
