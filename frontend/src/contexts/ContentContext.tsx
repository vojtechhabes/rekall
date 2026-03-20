import {
  createContext,
  useContext,
  ReactNode,
  useState,
  useEffect,
} from "react";
import {
  CreateFolderDto,
  FolderContentDto,
  ResponseFolderDto,
  UpdateFolderDto,
} from "../dtos/folderDtos";
import { useAuth } from "./AuthContext";
import {
  CreateSetDto,
  ExportSetDto,
  ImportSetDto,
  ImportSetByTextDto,
  ResponseSetDto,
  UpdateSetDto,
} from "../dtos/setDtos";
import {
  CreateCardDto,
  ResponseCardDto,
  UpdateCardDto,
} from "../dtos/cardDtos";
import { ResponseContentSearchDto } from "../dtos/contentSearchDtos";
import {
  ResponseLearningStateDto,
  UpdateLearningStateDto,
} from "../dtos/learningStateDtos";

interface ContentContextProps {
  folders: Map<string, ResponseFolderDto>;
  folderContents: Map<string, FolderContentDto>;
  sets: Map<string, ResponseSetDto>;
  cards: Map<string, ResponseCardDto[]>;
  learningStates: Map<string, ResponseLearningStateDto>;

  fetchFolder: (folderId: string) => Promise<ResponseFolderDto>;
  fetchFolderContent: (folderId: string) => Promise<FolderContentDto>;
  createFolder: (data: CreateFolderDto) => Promise<ResponseFolderDto>;
  updateFolder: (
    folderId: string,
    data: UpdateFolderDto
  ) => Promise<ResponseFolderDto>;
  fetchFolderPath: (
    folder: ResponseFolderDto | null
  ) => Promise<ResponseFolderDto[] | undefined>;
  deleteFolder: (folderId: string) => Promise<void>;

  fetchSet: (setId: string) => Promise<ResponseSetDto>;
  createSet: (data: CreateSetDto) => Promise<ResponseSetDto>;
  updateSet: (setId: string, data: UpdateSetDto) => Promise<ResponseSetDto>;
  deleteSet: (setId: string) => Promise<void>;
  exportSet: (setId: string) => Promise<void>;
  importSet: (data: ImportSetDto) => Promise<ResponseSetDto>;
  importSetByText: (data: ImportSetByTextDto) => Promise<ResponseSetDto>;

  fetchCards: (setId: string) => Promise<ResponseCardDto[]>;
  createCard: (setId: string, data: CreateCardDto) => Promise<ResponseCardDto>;
  updateCard: (
    setId: string,
    cardId: string,
    data: UpdateCardDto
  ) => Promise<ResponseCardDto>;
  deleteCard: (setId: string, cardId: string) => Promise<void>;
  searchCards: (query: string) => Promise<ResponseContentSearchDto>;
  fetchLearningState: (setId: string) => Promise<ResponseLearningStateDto>;
  updateLearningState: (
    setId: string,
    data: UpdateLearningStateDto
  ) => Promise<ResponseLearningStateDto>;
  deleteLearningState: (setId: string) => Promise<void>;
}

const ContentContext = createContext<ContentContextProps | null>(null);

const ContentProvider = ({ children }: { children: ReactNode }) => {
  const { apiRequest, user } = useAuth();

  const [folders, setFolders] = useState<Map<string, ResponseFolderDto>>(
    new Map()
  );
  const [folderContents, setFolderContents] = useState<
    Map<string, FolderContentDto>
  >(new Map());
  const [sets, setSets] = useState<Map<string, ResponseSetDto>>(new Map());
  const [cards, setCards] = useState<Map<string, ResponseCardDto[]>>(new Map());
  const [learningStates, setLearningStates] = useState<
    Map<string, ResponseLearningStateDto>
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
        content.folders.sort((a, b) => a.name.localeCompare(b.name));
        return new Map(prev).set(folder.parentFolderId || "root", content);
      }
      return prev;
    });

    return folder;
  };

  const updateFolder = async (
    folderId: string,
    data: UpdateFolderDto
  ): Promise<ResponseFolderDto> => {
    const folder = await apiRequest<ResponseFolderDto>(
      `/folder/${folderId}`,
      "PATCH",
      UpdateFolderDto,
      data
    );
    setFolders((prev) => new Map(prev).set(folderId, folder));
    setFolderContents((prev) => {
      const content = prev.get(folder.parentFolderId || "root");
      if (content) {
        const index = content.folders.findIndex((f) => f.id === folderId);
        if (index !== -1) {
          content.folders[index] = folder;
          return new Map(prev).set(folder.parentFolderId || "root", content);
        }
      }
      return prev;
    });
    return folder;
  };

  const fetchSet = async (setId: string): Promise<ResponseSetDto> => {
    const set = await apiRequest<ResponseSetDto>(`/set/${setId}`, "GET");
    setSets((prev) => new Map(prev).set(setId, set));
    return set;
  };

  const createSet = async (data: CreateSetDto): Promise<ResponseSetDto> => {
    const set = await apiRequest<ResponseSetDto>(
      `/set`,
      "POST",
      CreateSetDto,
      data
    );
    setSets((prev) => new Map(prev).set(set.id, set));

    setFolderContents((prev) => {
      const content = prev.get(data.parentFolderId || "root");
      if (content) {
        content.sets.push(set);
        content.sets.sort((a, b) => a.name.localeCompare(b.name));
        return new Map(prev).set(data.parentFolderId || "root", content);
      }
      return prev;
    });

    return set;
  };

  const importSet = async (data: ImportSetDto): Promise<ResponseSetDto> => {
    const set = await apiRequest<ResponseSetDto>(
      `/set/import`,
      "POST",
      ImportSetDto,
      data
    );
    setSets((prev) => new Map(prev).set(set.id, set));

    setFolderContents((prev) => {
      const content = prev.get(data.parentFolderId || "root");
      if (content) {
        content.sets.push(set);
        content.sets.sort((a, b) => a.name.localeCompare(b.name));
        return new Map(prev).set(data.parentFolderId || "root", content);
      }
      return prev;
    });

    return set;
  };

  const importSetByText = async (data: ImportSetByTextDto): Promise<ResponseSetDto> => {
    const set = await apiRequest<ResponseSetDto>(
      `/set/import-text`,
      "POST",
      ImportSetByTextDto,
      data
    );
    setSets((prev) => new Map(prev).set(set.id, set));

    setFolderContents((prev) => {
      const content = prev.get(data.parentFolderId || "root");
      if (content) {
        content.sets.push(set);
        content.sets.sort((a, b) => a.name.localeCompare(b.name));
        return new Map(prev).set(data.parentFolderId || "root", content);
      }
      return prev;
    });

    return set;
  };

  const updateSet = async (
    setId: string,
    data: UpdateSetDto
  ): Promise<ResponseSetDto> => {
    const set = await apiRequest<ResponseSetDto>(
      `/set/${setId}`,
      "PATCH",
      UpdateSetDto,
      data
    );
    setSets((prev) => new Map(prev).set(setId, set));
    setFolderContents((prev) => {
      const content = prev.get(set.parentFolderId || "root");
      if (content) {
        const index = content.sets.findIndex((s) => s.id === setId);
        if (index !== -1) {
          content.sets[index] = set;
          return new Map(prev).set(set.parentFolderId || "root", content);
        }
      }
      return prev;
    });
    return set;
  };

  const fetchCards = async (setId: string): Promise<ResponseCardDto[]> => {
    const cards = await apiRequest<ResponseCardDto[]>(
      `/set/${setId}/card`,
      "GET"
    );
    setCards((prev) => new Map(prev).set(setId, cards));
    return cards;
  };

  const createCard = async (
    setId: string,
    data: CreateCardDto
  ): Promise<ResponseCardDto> => {
    const card = await apiRequest<ResponseCardDto>(
      `/set/${setId}/card`,
      "POST",
      CreateCardDto,
      data
    );
    setCards((prev) => {
      const existingCards = prev.get(setId) || [];
      if (data.order !== undefined) {
        existingCards.splice(data.order, 0, card);
      } else {
        existingCards.push(card);
      }
      return new Map(prev).set(setId, existingCards);
    });
    return card;
  };

  const updateCard = async (
    setId: string,
    cardId: string,
    data: UpdateCardDto
  ): Promise<ResponseCardDto> => {
    const card = await apiRequest<ResponseCardDto>(
      `/card/${cardId}`,
      "PATCH",
      UpdateCardDto,
      data
    );
    setCards((prev) => {
      const existingCards = prev.get(setId) || [];
      const index = existingCards.findIndex((c) => c.id === cardId);
      if (index !== -1) {
        existingCards[index] = { ...existingCards[index], ...data };
        if (data.order !== undefined) {
          const validOrder = Math.min(
            Math.max(data.order, 0),
            existingCards.length - 1
          );
          existingCards.splice(index, 1);
          existingCards.splice(validOrder, 0, card);
        }
      }
      return new Map(prev).set(setId, existingCards);
    });
    return card;
  };

  const deleteFolder = async (folderId: string): Promise<void> => {
    const folder = folders.get(folderId);
    const parentFolderId = folder?.parentFolderId || "root";

    await apiRequest<void>(`/folder/${folderId}`, "DELETE");

    setFolders((prev) => {
      const newFolders = new Map(prev);
      newFolders.delete(folderId);
      return newFolders;
    });

    setFolderContents((prev) => {
      const newFolderContents = new Map(prev);
      const parentContent = newFolderContents.get(parentFolderId);

      if (parentContent) {
        parentContent.folders = parentContent.folders.filter(
          (f) => f.id !== folderId
        );
        newFolderContents.set(parentFolderId, parentContent);
      }

      newFolderContents.delete(folderId);

      return newFolderContents;
    });
  };

  const deleteSet = async (setId: string): Promise<void> => {
    const set = sets.get(setId);
    const parentFolderId = set?.parentFolderId || "root";

    await apiRequest<void>(`/set/${setId}`, "DELETE");

    setSets((prev) => {
      const newSets = new Map(prev);
      newSets.delete(setId);
      return newSets;
    });

    setFolderContents((prev) => {
      const newFolderContents = new Map(prev);
      const parentContent = newFolderContents.get(parentFolderId);

      if (parentContent) {
        parentContent.sets = parentContent.sets.filter((s) => s.id !== setId);
        newFolderContents.set(parentFolderId, parentContent);
      }

      return newFolderContents;
    });

    setCards((prev) => {
      const newCards = new Map(prev);
      newCards.delete(setId);
      return newCards;
    });
  };

  const exportSet = async (setId: string): Promise<void> => {
    const response = await apiRequest<ExportSetDto>(
      `/set/${setId}/export`,
      "GET"
    );
    const blob = new Blob([JSON.stringify(response)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${response.name}.flashcards`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const deleteCard = async (setId: string, cardId: string): Promise<void> => {
    await apiRequest<void>(`/card/${cardId}`, "DELETE");

    setCards((prev) => {
      const newCards = new Map(prev);
      const setCards = newCards.get(setId);

      if (setCards) {
        newCards.set(
          setId,
          setCards.filter((card) => card.id !== cardId)
        );
      }

      return newCards;
    });
  };

  const searchCards = async (
    query: string
  ): Promise<ResponseContentSearchDto> => {
    return await apiRequest<ResponseContentSearchDto>(
      `/content-search?query=${encodeURIComponent(query)}`,
      "GET"
    );
  };

  const fetchLearningState = async (
    setId: string
  ): Promise<ResponseLearningStateDto> => {
    const state = await apiRequest<ResponseLearningStateDto>(
      `/set/${setId}/learning-state`,
      "GET"
    );
    setLearningStates((prev) => new Map(prev).set(setId, state));
    return state;
  };

  const updateLearningState = async (
    setId: string,
    data: UpdateLearningStateDto
  ): Promise<ResponseLearningStateDto> => {
    const state = await apiRequest<ResponseLearningStateDto>(
      `/set/${setId}/learning-state`,
      "PUT",
      UpdateLearningStateDto,
      data
    );
    setLearningStates((prev) => new Map(prev).set(setId, state));
    return state;
  };

  const deleteLearningState = async (setId: string): Promise<void> => {
    await apiRequest<void>(`/set/${setId}/learning-state`, "DELETE");
    setLearningStates((prev) => {
      const newStates = new Map(prev);
      newStates.delete(setId);
      return newStates;
    });
  };

  useEffect(() => {
    if (!user) {
      setFolders(new Map());
      setFolderContents(new Map());
      setSets(new Map());
      setCards(new Map());
      setLearningStates(new Map());
      return;
    }
  }, [user]);

  return (
    <ContentContext.Provider
      value={{
        folders,
        folderContents,
        sets,
        cards,
        learningStates,

        fetchFolder,
        fetchFolderContent,
        createFolder,
        updateFolder,
        fetchFolderPath,
        deleteFolder,

        fetchSet,
        createSet,
        updateSet,
        deleteSet,
        exportSet,
        importSet,
        importSetByText,

        fetchCards,
        createCard,
        updateCard,
        deleteCard,
        searchCards,
        fetchLearningState,
        updateLearningState,
        deleteLearningState,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
};

const useContent = (): ContentContextProps => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent must be used within a ContentProvider");
  }
  return context;
};

export { ContentProvider, useContent };
