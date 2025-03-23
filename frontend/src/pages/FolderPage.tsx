import { useParams } from "react-router";
import { Link } from "react-router";
import Folder from "../components/design/Folder";
import Header from "../components/design/Header";
import Set from "../components/design/Set";
import Button from "../components/design/Button";
import { useContent } from "../contexts/ContentContext";
import useAsync from "../utils/useAsyncHook";
import { useEffect, useState } from "react";
import { FolderContentDto, ResponseFolderDto } from "../dtos/folderDtos";
import CreateContent from "../components/CreateContent";

const FolderPage = () => {
  const { folderId } = useParams();
  const {
    folders,
    folderContents,
    fetchFolder,
    fetchFolderContent,
    fetchFolderPath,
  } = useContent();

  const [currentFolder, setCurrentFolder] = useState<ResponseFolderDto | null>(
    folders.get(folderId!) || null
  );
  const [currentFolderContent, setCurrentFolderContent] =
    useState<FolderContentDto | null>(folderContents.get(folderId!) || null);
  const [currentFolderPath, setCurrentFolderPath] = useState<
    ResponseFolderDto[] | null
  >(null);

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

  useEffect(() => {
    setCurrentFolder(folders.get(folderId!) || null);
  }, [folderId, folders]);
  useEffect(() => {
    setCurrentFolderContent(folderContents.get(folderId!) || null);
  }, [folderId, folderContents]);
  useEffect(() => {
    if (!currentFolder) {
      handleFetchFolder.execute();
    }
  }, [currentFolder]);
  useEffect(() => {
    if (!currentFolderContent) {
      handleFetchFolderContent.execute();
    }
  }, [currentFolderContent]);
  useEffect(() => {
    if (currentFolder) {
      handleFetchFolderPath.execute(currentFolder);
    }
  }, [currentFolder]);

  return (
    <>
      <Header title="My library" />
      <main className="normal-layout">
        <CreateContent folderId={folderId} />

        {(handleFetchFolder.loading ||
          handleFetchFolderContent.loading ||
          handleFetchFolderPath.loading) && (
          <article className="normal-layout__group">
            <p className="note">Loading...</p>
          </article>
        )}

        {handleFetchFolder.error && (
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">Something went wrong</h2>
            <p className="note">{handleFetchFolder.error.message}</p>
          </article>
        )}

        {handleFetchFolderPath.error && (
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">Something went wrong</h2>
            <p className="note">{handleFetchFolderPath.error.message}</p>
          </article>
        )}

        {currentFolder && currentFolderPath && (
          <section className="folder-navigation">
            <nav>
              <ul className="folder-navigation__path-list">
                <li className="folder-navigation__path-item">
                  <Link to="/">Home</Link>
                </li>
                {currentFolderPath.map((folder) => (
                  <li key={folder.id} className="folder-navigation__path-item">
                    <Link to={`/folder/${folder.id}`}>{folder.name}</Link>
                  </li>
                ))}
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
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">Something went wrong</h2>
            <p className="note">{handleFetchFolderContent.error.message}</p>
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
                      emoji={folder.emoji ? folder.emoji : undefined}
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
