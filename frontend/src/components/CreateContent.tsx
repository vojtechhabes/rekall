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
import { createPortal } from "react-dom";
import Textarea from "./design/Textarea";

interface CreateContentProps {
  folderId?: string;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}

const CreateContent = ({ folderId, headingLevel = 2 }: CreateContentProps) => {
  const { createFolder, createSet, importSet, importSetByText } = useContent();
  const HeadingTag = `h${headingLevel}` as keyof JSX.IntrinsicElements;

  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const newContentModalRef = useRef<ButtonListModalHandle>(null);
  const newFolderModalRef = useRef<ModalHandle>(null);
  const newSetModalRef = useRef<ModalHandle>(null);

  const importOptionsModalRef = useRef<ButtonListModalHandle>(null);
  const importTextModalRef = useRef<ModalHandle>(null);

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
      importOptionsModalRef.current?.close();
    },
    {
      successMessage: "Set imported successfully",
      loadingMessage: "Importing set...",
    }
  );

  const handleImportSetByText = useAsync(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const name = formData.get("name") as string;
      const text = formData.get("text") as string;
      const cardSeparator = formData.get("cardSeparator") as string;
      const frontBackSeparator = formData.get("frontBackSeparator") as string;

      await importSetByText({
        name,
        color: selectedColor,
        parentFolderId: folderId || null,
        text,
        cardSeparator,
        frontBackSeparator,
      });
      importTextModalRef.current?.close();
      setSelectedColor(null);
    },
    {
      successMessage: "Set imported successfully",
      loadingMessage: "Importing set...",
    }
  );

  return createPortal(
    <section className="fab">
      <ButtonListModal
        activator={<Button icon="add" format="large" color="primary" />}
        ref={newContentModalRef}
        title="Create new"
        headingLevel={headingLevel}
        items={[
          {
            label: "Folder",
            icon: "folder",
            onClick: () => {
              newContentModalRef.current?.close();
              setTimeout(() => {
                newFolderModalRef.current?.open();
              }, 300);
            },
          },
          {
            label: "Set",
            icon: "school",
            onClick: () => {
              newContentModalRef.current?.close();
              setTimeout(() => {
                newSetModalRef.current?.open();
              }, 300);
            },
          },
          {
            label: "Import set",
            icon: "upload",
            onClick: () => {
              newContentModalRef.current?.close();
              setTimeout(() => {
                importOptionsModalRef.current?.open();
              }, 300);
            },
          },
        ]}
      />
      <ButtonListModal
        ref={importOptionsModalRef}
        title="Import options"
        headingLevel={headingLevel}
        items={[
          {
            label: "From text",
            icon: "notes",
            onClick: () => {
              importOptionsModalRef.current?.close();
              setTimeout(() => {
                importTextModalRef.current?.open();
              }, 300);
            },
          },
          {
            label: "From file",
            icon: "description",
            onClick: () => {
              handleImportSet.execute();
            },
          },
        ]}
      />
      <Modal ref={newFolderModalRef}>
        <HeadingTag className="heading heading--medium">New folder</HeadingTag>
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
              label="Create"
            />
          </section>
        </form>
      </Modal>
      <Modal ref={newSetModalRef}>
        <HeadingTag className="heading heading--medium">New set</HeadingTag>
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
              label="Create"
            />
          </section>
        </form>
      </Modal>
      <Modal ref={importTextModalRef}>
        <HeadingTag className="heading heading--medium">Import from text</HeadingTag>
        <form className="form" onSubmit={handleImportSetByText.execute}>
          <Input type="text" name="name" label="Name" icon="title" required />

          <Input type="text" name="cardSeparator" label="Card separator" icon="splitscreen" required defaultValue=";;;" />
          <Input type="text" name="frontBackSeparator" label="Front/back separator" icon="flip" required defaultValue=">>>" />
          <Textarea name="text" label="Text to process" required maxRows={10} />
          <ColorSelect
            selectedColor={selectedColor}
            onColorSelect={setSelectedColor}
          />
          <section className="actions">
            <Button
              type="submit"
              color="primary"
              format="normal"
              icon="upload"
              label="Import"
            />
          </section>
        </form>
      </Modal>
    </section>,
    document.getElementById("root") || document.body
  );
};

export default CreateContent;
