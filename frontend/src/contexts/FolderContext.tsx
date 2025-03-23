import { createContext, useContext, ReactNode, useState } from "react";
import {
  CreateFolderDto,
  FolderContentDto,
  ResponseFolderDto,
} from "../dtos/folderDtos";
import { useAuth } from "./AuthContext";

interface FolderContextProps {
  folders: Map<string, ResponseFolderDto>;
  folderContents: Map<string, FolderContentDto>;

  fetchFolder: (folderId: string) => Promise<ResponseFolderDto>;
  fetchFolderContent: (folderId: string) => Promise<FolderContentDto>;
  createFolder: (data: CreateFolderDto) => Promise<ResponseFolderDto>;
  fetchFolderPath: (
    folder: ResponseFolderDto | null
  ) => Promise<ResponseFolderDto[] | undefined>;
}

const FolderContext = createContext<FolderContextProps | null>(null);

const FolderProvider = ({ children }: { children: ReactNode }) => {
  const { apiRequest } = useAuth();

  const [folders, setFolders] = useState<Map<string, ResponseFolderDto>>(
    new Map()
  );
  const [folderContents, setFolderContents] = useState<
    Map<string, FolderContentDto>
  >(new Map());

  const fetchFolder = async (folderId: string): Promise<ResponseFolderDto> => {
    const folder = await apiRequest<ResponseFolderDto>(
      `/folder/${folderId}`,
      "GET"
    );
    setFolders((prev) => new Map(prev).set(folderId, folder));
    return folder;
  };

  const fetchFolderContent = async (
    folderId: string
  ): Promise<FolderContentDto> => {
    const folderContent = await apiRequest<FolderContentDto>(
      `/folder/${folderId}/content`,
      "GET"
    );
    setFolderContents((prev) => new Map(prev).set(folderId, folderContent));
    return folderContent;
  };

  const fetchFolderPath = async (folder: ResponseFolderDto | null) => {
    if (!folder) return;

    const path: ResponseFolderDto[] = [];
    let current = folder;

    while (current.parentFolderId) {
      const parent =
        folders.get(current.parentFolderId) ||
        (await fetchFolder(current.parentFolderId));
      if (!parent) break;
      path.unshift(parent);
      current = parent;
    }

    return path;
  };

  const createFolder = async (
    data: CreateFolderDto
  ): Promise<ResponseFolderDto> => {
    const folder = await apiRequest<ResponseFolderDto>(
      `/folder`,
      "POST",
      CreateFolderDto,
      data
    );
    setFolders((prev) => new Map(prev).set(folder.id, folder));

    setFolderContents((prev) => {
      const content = prev.get(folder.parentFolderId || "root");
      if (content) {
        content.folders.push(folder);
        return new Map(prev).set(folder.parentFolderId || "root", content);
      }
      return prev;
    });

    return folder;
  };

  return (
    <FolderContext.Provider
      value={{
        folders,
        folderContents,

        fetchFolder,
        fetchFolderContent,
        createFolder,
        fetchFolderPath,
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
