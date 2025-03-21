import Button from "../components/design/Button";
import Folder from "../components/design/Folder";
import Header from "../components/design/Header";
import Set from "../components/design/Set";
import Modal, { ModalHandle } from "../components/design/Modal";
import { useRef } from "react";
import ButtonList from "../components/design/ButtonList";

const Dashboard = () => {
  const newContentModalRef = useRef<ModalHandle>(null);
  const newFolderModalRef = useRef<ModalHandle>(null);
  const newSetModalRef = useRef<ModalHandle>(null);
  return (
    <>
      <Header title="Home" />
      <main className="normal-layout">
        <section className="fab">
          <Modal
            activator={<Button icon="add" format="large" color="primary" />}
            ref={newContentModalRef}
          >
            <h2 className="heading heading--large">Create new</h2>
            <p className="note">
              Choose which type of content you want to create.
            </p>
            <ButtonList
              items={[
                {
                  label: "Folder",
                  icon: "folder",
                  onClick: () => {
                    newContentModalRef.current?.close();
                    newFolderModalRef.current?.open();
                  },
                },
                {
                  label: "Set",
                  icon: "school",
                  onClick: () => {
                    newContentModalRef.current?.close();
                    newSetModalRef.current?.open();
                  },
                },
              ]}
            />
          </Modal>
          <Modal ref={newFolderModalRef}>
            <h2 className="heading heading--large">Create new folder</h2>
            <p className="note">Folders are used to organize your sets.</p>
          </Modal>
          <Modal ref={newSetModalRef}>
            <h2 className="heading heading--large">Create new set</h2>
            <p className="note">Sets are used to organize your cards.</p>
          </Modal>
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
