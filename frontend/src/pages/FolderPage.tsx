import { useNavigate, useParams } from "react-router";
import { Link } from "react-router";
import Folder from "../components/design/Folder";
import Set from "../components/design/Set";
import Button from "../components/design/Button";
import { useContent } from "../contexts/ContentContext";
import useAsync from "../utils/useAsyncHook";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { FolderContentDto, ResponseFolderDto } from "../dtos/folderDtos";
import CreateContent from "../components/CreateContent";
import ButtonListModal, {
  ButtonListModalHandle,
} from "../components/design/ButtonListModal";
import Modal, { ModalHandle } from "../components/design/Modal";
import Input from "../components/design/Input";
import EmojiPicker from "../components/design/EmojiPicker";
import ColorSelect from "../components/ColorSelect";
import LoadingBox from "../components/design/LoadingBox";
import useStaggerAnimation, {
  calculateSequentialDelay,
} from "../hooks/useStaggerAnimation";

const FolderPage = () => {
  const { folderId } = useParams();
  const {
    folders,
    folderContents,
    fetchFolder,
    fetchFolderContent,
    fetchFolderPath,
    updateFolder,
    deleteFolder,
  } = useContent();
  const navigate = useNavigate();

  const [currentFolder, setCurrentFolder] = useState<ResponseFolderDto | null>(
    folders.get(folderId!) || null
  );
  const [currentFolderContent, setCurrentFolderContent] =
    useState<FolderContentDto | null>(folderContents.get(folderId!) || null);
  const [currentFolderPath, setCurrentFolderPath] = useState<
    ResponseFolderDto[] | null
  >(null);

  const { containerRef: foldersRef } = useStaggerAnimation([
    currentFolderContent?.folders || [],
  ]);
  const { containerRef: setsRef } = useStaggerAnimation(
    [currentFolderContent?.sets || []],
    {
      startDelay: calculateSequentialDelay(
        currentFolderContent?.folders.length || 0
      ),
    }
  );

  const folderDetailsModalRef = useRef<ButtonListModalHandle>(null);
  const editFolderModalRef = useRef<ModalHandle>(null);
  const deleteConfirmModalRef = useRef<ModalHandle>(null);

  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(
    currentFolder?.emoji || null
  );
  const [selectedColor, setSelectedColor] = useState<string | null>(
    currentFolder?.color || null
  );

  const handleFetchFolder = useAsync(async () => {
    const folder = await fetchFolder(folderId!);
    setCurrentFolder(folder);
  });

  const handleFetchFolderContent = useAsync(async () => {
    const content = await fetchFolderContent(folderId!);
    setCurrentFolderContent(content);
  });

  const handleFetchFolderPath = useAsync(async (folder: ResponseFolderDto) => {
    const path = await fetchFolderPath(folder);
    setCurrentFolderPath(path || null);
  });

  const handleUpdateFolder = useAsync(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const name = formData.get("name") as string;

      await updateFolder(folderId!, {
        name,
        color: selectedColor,
        emoji: selectedEmoji,
      });

      editFolderModalRef.current?.close();
    },
    {
      successMessage: "Folder updated",
      loadingMessage: "Updating folder...",
    }
  );

  const handleDeleteFolder = useAsync(
    async () => {
      const parentFolderId = currentFolder?.parentFolderId;
      if (parentFolderId) {
        navigate("/folder/" + parentFolderId);
      } else {
        navigate("/");
      }
      setTimeout(async () => {
        await deleteFolder(folderId!);
        deleteConfirmModalRef.current?.close();
      }, 300);
    },
    {
      successMessage: "Folder deleted",
      loadingMessage: "Deleting folder...",
    }
  );

  useEffect(() => {
    setCurrentFolder(folders.get(folderId!) || null);
    setSelectedEmoji(folders.get(folderId!)?.emoji || null);
    setSelectedColor(folders.get(folderId!)?.color || null);
  }, [folderId, folders]);
  useEffect(() => {
    setCurrentFolderContent(folderContents.get(folderId!) || null);
  }, [folderId, folderContents]);
  useEffect(() => {
    if (!currentFolder) {
      handleFetchFolder.execute();
    } else {
      handleFetchFolderPath.execute(currentFolder);
    }
  }, [currentFolder]);
  useEffect(() => {
    if (!currentFolderContent) {
      handleFetchFolderContent.execute();
    }
  }, [currentFolderContent]);

  return (
    <>
      <main className="normal-layout">
        <CreateContent folderId={folderId} headingLevel={3} />

        {(handleFetchFolder.loading ||
          handleFetchFolderContent.loading ||
          handleFetchFolderPath.loading) && (
          <LoadingBox message="Loading folder and content..." />
        )}

        {(handleFetchFolder.error ||
          handleFetchFolderPath.error ||
          handleFetchFolderContent.error) && (
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">Something went wrong</h2>)
            {handleFetchFolder.error && (
              <p className="note">
                While fetching folder details: {handleFetchFolder.error.message}
              </p>
            )}
            {handleFetchFolderPath.error && (
              <p className="note">
                While fetching folder path:{" "}
                {handleFetchFolderPath.error.message}
              </p>
            )}
            {handleFetchFolderContent.error && (
              <p className="note">
                While fetching folder content:{" "}
                {handleFetchFolderContent.error.message}
              </p>
            )}
          </article>
        )}

        {currentFolder && currentFolderPath && (
          <section
            className="folder-navigation"
            style={
              currentFolder.color
                ? ({ "--custom-color": currentFolder.color } as CSSProperties)
                : {}
            }
          >
            <nav>
              <ul className="folder-navigation__path-list">
                <li className="folder-navigation__path-item">
                  <Link to="/">Home</Link>
                </li>
                {currentFolderPath.map((folder) => (
                  <li key={folder.id} className="folder-navigation__path-item">
                    <Link to={`/folder/${folder.id}`}>
                      {folder.emoji ? folder.emoji + " " : ""}
                      {folder.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="folder-navigation__title-container">
              <h2 className="heading heading--large folder-navigation__title">
                {currentFolder.emoji ? currentFolder.emoji + " " : ""}
                {currentFolder.name}
              </h2>
              <ButtonListModal
                headingLevel={3}
                activator={
                  <Button icon="more_vert" format="small" color="transparent" />
                }
                ref={folderDetailsModalRef}
                title="Folder options"
                items={[
                  {
                    label: "Delete",
                    icon: "delete",
                    onClick: () => {
                      folderDetailsModalRef.current?.close();
                      setTimeout(() => {
                        deleteConfirmModalRef.current?.open();
                      }, 300);
                    },
                  },
                  {
                    label: "Edit",
                    icon: "edit",
                    onClick: () => {
                      folderDetailsModalRef.current?.close();
                      setTimeout(() => {
                        editFolderModalRef.current?.open();
                      }, 300);
                    },
                  },
                ]}
              />

              <Modal ref={editFolderModalRef}>
                <h3 className="heading heading--medium">Edit folder</h3>
                <form className="form" onSubmit={handleUpdateFolder.execute}>
                  <div className="form__group">
                    <EmojiPicker
                      selectedEmoji={selectedEmoji}
                      onEmojiSelect={setSelectedEmoji}
                    />
                    <Input
                      type="text"
                      name="name"
                      label="Name"
                      icon="title"
                      required
                      defaultValue={currentFolder.name || ""}
                    />
                  </div>
                  <ColorSelect
                    selectedColor={selectedColor}
                    onColorSelect={setSelectedColor}
                  />
                  <section className="actions">
                    <Button
                      type="submit"
                      color="primary"
                      format="normal"
                      icon="done"
                      label="Save"
                    />
                  </section>
                </form>
              </Modal>

              <Modal ref={deleteConfirmModalRef}>
                <h3 className="heading heading--medium">Delete folder</h3>
                <p className="note">
                  Are you sure you want to delete this folder? This action
                  cannot be undone.
                </p>
                <section className="actions">
                  <Button
                    color="danger"
                    format="normal"
                    icon="delete"
                    label="Delete"
                    onClick={handleDeleteFolder.execute}
                  />
                </section>
              </Modal>
            </div>
          </section>
        )}

        {handleFetchFolderContent.error && (
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">Something went wrong</h2>
            <p className="note">{handleFetchFolderContent.error.message}</p>
          </article>
        )}

        {currentFolderContent && (
          <>
            {currentFolderContent.folders.length === 0 &&
              currentFolderContent.sets.length === 0 && (
                <p className="note">
                  To add content, use the "+" button in the bottom right. 🚀
                </p>
              )}

            {currentFolderContent.folders.length !== 0 && (
              <section className="normal-layout__group">
                {currentFolderContent.folders.length !== 0 &&
                  currentFolderContent.sets.length !== 0 && (
                    <h3 className="heading heading--small">Folders</h3>
                  )}
                <ul className="library-content-list" ref={foldersRef}>
                  {currentFolderContent.folders.map((folder) => (
                    <li key={folder.id}>
                      <Folder
                        name={folder.name}
                        link={"/folder/" + folder.id}
                        customColor={folder.color ? folder.color : undefined}
                        emoji={folder.emoji ? folder.emoji : undefined}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {currentFolderContent.sets.length !== 0 && (
              <section className="normal-layout__group">
                {currentFolderContent.folders.length !== 0 &&
                  currentFolderContent.sets.length !== 0 && (
                    <h3 className="heading heading--small">Sets</h3>
                  )}
                <ul className="library-content-list" ref={setsRef}>
                  {currentFolderContent.sets.map((set) => (
                    <li key={set.id}>
                      <Set
                        name={set.name}
                        actionButtonIcon="school"
                        actionButtonLink={"/set/" + set.id + "/learn"}
                        link={"/set/" + set.id}
                        customColor={set.color ? set.color : undefined}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </main>
    </>
  );
};

export default FolderPage;
