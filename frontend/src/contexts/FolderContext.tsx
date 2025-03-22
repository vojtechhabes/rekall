import { createContext, useContext, ReactNode } from "react";
import { FolderContentDto, ResponseFolderDto } from "../dtos/folderDtos";
import { useAuth } from "./AuthContext";

interface FolderContextProps {
  fetchFolder: (folderId: string) => Promise<ResponseFolderDto>;
  fetchFolderContent: (folderId: string) => Promise<FolderContentDto>;
}

const FolderContext = createContext<FolderContextProps | null>(null);

const FolderProvider = ({ children }: { children: ReactNode }) => {
  const { apiRequest } = useAuth();

  const fetchFolder = async (folderId: string) => {
    const folder = await apiRequest<ResponseFolderDto>(
      `/folder/${folderId}`,
      "GET"
    );
    return folder;
  };

  const fetchFolderContent = async (
    folderId: string
  ): Promise<FolderContentDto> => {
    const folderContent = await apiRequest<FolderContentDto>(
      `/folder/${folderId}/content`,
      "GET"
    );
    return folderContent;
  };

  return (
    <FolderContext.Provider
      value={{
        fetchFolder,
        fetchFolderContent,
      }}
    >
      {children}
    </FolderContext.Provider>
  );
};

const useFolder = (): FolderContextProps => {
  const context = useContext(FolderContext);
  if (!context) {
    throw new Error("useFolder must be used within a FolderProvider");
  }
  return context;
};

export { FolderProvider, useFolder };
