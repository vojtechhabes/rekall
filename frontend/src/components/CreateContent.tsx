import Button from "../components/design/Button";
import Modal, { ModalHandle } from "../components/design/Modal";
import ButtonListModal, {
  ButtonListModalHandle,
} from "../components/design/ButtonListModal";
import { useRef, useState } from "react";
import { useContent } from "../contexts/ContentContext";
import useAsync from "../utils/useAsyncHook";
import Input from "../components/design/Input";
import EmojiPicker from "../components/design/EmojiPicker";
import ColorSelect from "./ColorSelect";

interface CreateContentProps {
  folderId?: string;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}

const CreateContent = ({ folderId, headingLevel = 2 }: CreateContentProps) => {
  const { createFolder, createSet, importSet } = useContent();
  const HeadingTag = `h${headingLevel}` as keyof JSX.IntrinsicElements;

  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const newContentModalRef = useRef<ButtonListModalHandle>(null);
  const newFolderModalRef = useRef<ModalHandle>(null);
  const newSetModalRef = useRef<ModalHandle>(null);

  const handleCreateFolder = useAsync(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const name = formData.get("name") as string;

      await createFolder({
        name,
        emoji: selectedEmoji,
        color: selectedColor,
        parentFolderId: folderId || null,
      });
      newFolderModalRef.current?.close();

      setSelectedEmoji(null);
      setSelectedColor(null);
    },
    {
      successMessage: "Folder created successfully",
      loadingMessage: "Creating folder...",
    }
  );

  const handleCreateSet = useAsync(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const name = formData.get("name") as string;

      await createSet({
        name,
        color: selectedColor,
        parentFolderId: folderId || null,
      });
      newSetModalRef.current?.close();

      setSelectedColor(null);
    },
    {
      successMessage: "Set created successfully",
      loadingMessage: "Creating set...",
    }
  );

  const handleImportSet = useAsync(
    async () => {
      const fileList = await new Promise<FileList | null>((resolve) => {
        const input = document.createElement("input");
        input.type = "file";
        input.style.display = "none";
        input.multiple = true;
        input.accept = ".flashcards";

        input.onchange = () => {
          resolve(input.files);
          document.body.removeChild(input);
        };

        document.body.appendChild(input);
        input.click();
      });
      if (!fileList || fileList.length === 0) return;
      const file = fileList[0];
      const text = await file.text();
      const data = JSON.parse(text);
      await importSet({ ...data, parentFolderId: folderId || null });
      newContentModalRef.current?.close();
    },
    {
      successMessage: "Set imported successfully",
      loadingMessage: "Importing set...",
    }
  );

  return (
    <section className="fab">
      <ButtonListModal
        activator={<Button icon="add" format="large" color="primary" />}
        ref={newContentModalRef}
        title="Create new"
        description="Choose which type of content you want to create."
        headingLevel={headingLevel}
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
          {
            label: "Import set",
            icon: "upload",
            onClick: () => {
              handleImportSet.execute();
            },
          },
        ]}
      />
      <Modal ref={newFolderModalRef}>
        <HeadingTag className="heading heading--large">
          Create new folder
        </HeadingTag>
        <p className="note">Folders are used to organize your sets.</p>
        <form className="form" onSubmit={handleCreateFolder.execute}>
          <div className="form__group">
            <EmojiPicker
              selectedEmoji={selectedEmoji}
              onEmojiSelect={setSelectedEmoji}
            />
            <Input type="text" name="name" label="Name" icon="title" required />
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
              icon="add"
              label="Create folder"
            />
          </section>
        </form>
      </Modal>
      <Modal ref={newSetModalRef}>
        <HeadingTag className="heading heading--large">
          Create new set
        </HeadingTag>
        <p className="note">Sets are used to organize your cards.</p>
        <form className="form" onSubmit={handleCreateSet.execute}>
          <Input type="text" name="name" label="Name" icon="title" required />
          <ColorSelect
            selectedColor={selectedColor}
            onColorSelect={setSelectedColor}
          />
          <section className="actions">
            <Button
              type="submit"
              color="primary"
              format="normal"
              icon="add"
              label="Create set"
            />
          </section>
        </form>
      </Modal>
    </section>
  );
};

export default CreateContent;
