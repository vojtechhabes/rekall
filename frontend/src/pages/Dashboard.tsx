import Button from "../components/design/Button";
import Folder from "../components/design/Folder";
import Header from "../components/design/Header";
import Set from "../components/design/Set";
import Modal, { ModalHandle } from "../components/design/Modal";
import { useEffect, useRef, useState } from "react";
import ButtonList from "../components/design/ButtonList";
import { FolderContentDto } from "../dtos/folderDtos";
import { useFolder } from "../contexts/FolderContext";
import useAsync from "../utils/useAsyncHook";

const Dashboard = () => {
  const { fetchFolderContent } = useFolder();

  const newContentModalRef = useRef<ModalHandle>(null);
  const newFolderModalRef = useRef<ModalHandle>(null);
  const newSetModalRef = useRef<ModalHandle>(null);

  const [currentFolderContent, setCurrentFolderContent] =
    useState<FolderContentDto | null>(null);

  const handleFetchFolderContent = useAsync(async () => {
    const content = await fetchFolderContent("root");
    setCurrentFolderContent(content);
  });

  useEffect(() => {
    handleFetchFolderContent.execute();
  }, []);

  return (
    <>
      <Header title="My library" />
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

        {handleFetchFolderContent.loading && (
          <article className="normal-layout__group">
            <p className="note">Loading...</p>
          </article>
        )}

        {handleFetchFolderContent.error && (
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">Something went wrong</h2>
            <p className="note">{handleFetchFolderContent.error.message}</p>
          </article>
        )}

        {currentFolderContent && (
          <section className="normal-layout__group">
            <h2 className="heading heading--medium">Folders</h2>

            {currentFolderContent.folders.length === 0 ? (
              <p className="note">No folders found.</p>
            ) : (
              <ul className="library-content-list">
                {currentFolderContent.folders.map((folder) => (
                  <li key={folder.id}>
                    <Folder
                      name={folder.name}
                      link={"/folder/" + folder.id}
                      customColor={folder.color ? folder.color : undefined}
                      emoji={folder?.emoji ? folder.emoji : undefined}
                    />
                  </li>
                ))}
              </ul>
            )}

            <h2 className="heading heading--medium">Sets</h2>

            {currentFolderContent.sets.length === 0 ? (
              <p className="note">No sets found.</p>
            ) : (
              <ul className="library-content-list">
                {currentFolderContent.sets.map((set) => (
                  <li key={set.id}>
                    <Set
                      name={set.name}
                      actionButtonIcon="school"
                      actionButtonLink="/set/learn"
                      link={"/set/" + set.id}
                      customColor={set.color ? set.color : undefined}
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </main>
    </>
  );
};

export default Dashboard;
