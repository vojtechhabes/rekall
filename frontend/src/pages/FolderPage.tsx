import { useParams } from "react-router";
import { Link } from "react-router";
import Folder from "../components/design/Folder";
import Header from "../components/design/Header";
import Set from "../components/design/Set";
import Button from "../components/design/Button";
import { useFolder } from "../contexts/FolderContext";
import useAsync from "../utils/useAsyncHook";
import { useEffect, useState, useRef } from "react";
import { FolderContentDto, ResponseFolderDto } from "../dtos/folderDtos";
import ButtonList from "../components/design/ButtonList";
import Modal, { ModalHandle } from "../components/design/Modal";

const FolderPage = () => {
  const { folderId } = useParams();
  const { fetchFolder, fetchFolderContent } = useFolder();

  const newContentModalRef = useRef<ModalHandle>(null);
  const newFolderModalRef = useRef<ModalHandle>(null);
  const newSetModalRef = useRef<ModalHandle>(null);

  const [currentFolder, setCurrentFolder] = useState<ResponseFolderDto | null>(
    null
  );
  const [currentFolderContent, setCurrentFolderContent] =
    useState<FolderContentDto | null>(null);

  const handleFetchFolder = useAsync(async () => {
    if (folderId) {
      const folder = await fetchFolder(folderId);
      setCurrentFolder(folder);
    }
  });

  const handleFetchFolderContent = useAsync(async () => {
    if (folderId) {
      const content = await fetchFolderContent(folderId);
      setCurrentFolderContent(content);
    }
  });

  useEffect(() => {
    handleFetchFolder.execute();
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

        {handleFetchFolder.loading ||
          (handleFetchFolderContent.loading && (
            <article className="normal-layout__group">
              <p className="note">Loading...</p>
            </article>
          ))}

        {handleFetchFolder.error && (
          <article className="normal-layout__group">
            <p className="note">Error: {handleFetchFolder.error}</p>
          </article>
        )}

        {currentFolder && (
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
                {currentFolder.name}
              </h2>
              <Button
                icon="arrow_drop_down"
                format="small"
                color="background"
              />
            </div>
          </section>
        )}

        {handleFetchFolderContent.error && (
          <article className="normal-layout__group">
            <p className="note">Error: {handleFetchFolderContent.error}</p>
          </article>
        )}

        {currentFolderContent && (
          <section className="normal-layout__group">
            <h3 className="heading heading--medium">Folders</h3>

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

            <h3 className="heading heading--medium">Sets</h3>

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

export default FolderPage;
