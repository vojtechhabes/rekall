import Folder from "../components/design/Folder";
import Header from "../components/design/Header";
import Set from "../components/design/Set";
import { useEffect, useState } from "react";
import { FolderContentDto } from "../dtos/folderDtos";
import { useContent } from "../contexts/ContentContext";
import useAsync from "../utils/useAsyncHook";
import CreateContent from "../components/CreateContent";

const Dashboard = () => {
  const { folderContents, fetchFolderContent } = useContent();

  const [currentFolderContent, setCurrentFolderContent] =
    useState<FolderContentDto | null>(folderContents.get("root") || null);

  const handleFetchFolderContent = useAsync(async () => {
    const content = await fetchFolderContent("root");
    setCurrentFolderContent(content);
  });

  useEffect(() => {
    setCurrentFolderContent(folderContents.get("root") || null);
  }, [folderContents]);
  useEffect(() => {
    if (!currentFolderContent) {
      handleFetchFolderContent.execute();
    }
  }, []);

  return (
    <>
      <Header title="My library" />
      <main className="normal-layout">
        <CreateContent />

        {handleFetchFolderContent.loading && (
          <article className="normal-layout__group">
            <p className="note">Loading...</p>
          </article>
        )}

        {handleFetchFolderContent.error && (
          <article className="normal-layout__box">
            <h2 className="heading heading--medium">Something went wrong</h2>
            <p className="note">
              While fetching the content:
              {handleFetchFolderContent.error.message}
            </p>
          </article>
        )}

        {currentFolderContent && (
          <section className="normal-layout__group">
            {currentFolderContent.folders.length === 0 &&
              currentFolderContent.sets.length === 0 && (
                <p className="note">
                  To start, click the "+" button to create a new set or folder.
                </p>
              )}
            {currentFolderContent.folders.length !== 0 && (
              <>
                <h2 className="heading heading--medium">Folders</h2>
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
              </>
            )}

            {currentFolderContent.sets.length !== 0 && (
              <>
                <h2 className="heading heading--medium">Sets</h2>
                <ul className="library-content-list">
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
              </>
            )}
          </section>
        )}
      </main>
    </>
  );
};

export default Dashboard;
