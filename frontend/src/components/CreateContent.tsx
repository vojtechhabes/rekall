import Button from "../components/design/Button";
import Modal, { ModalHandle } from "../components/design/Modal";
import { useRef } from "react";
import ButtonList from "../components/design/ButtonList";
import { useContent } from "../contexts/ContentContext";
import useAsync from "../utils/useAsyncHook";
import Input from "../components/design/Input";

interface CreateContentProps {
  folderId?: string;
}

const CreateContent = ({ folderId }: CreateContentProps) => {
  const { createFolder, createSet } = useContent();

  const newContentModalRef = useRef<ModalHandle>(null);
  const newFolderModalRef = useRef<ModalHandle>(null);
  const newSetModalRef = useRef<ModalHandle>(null);

  const handleCreateFolder = useAsync(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const name = formData.get("name") as string;
      const emoji = (formData.get("emoji") as string) || null;
      const color = (formData.get("color") as string) || null;

      await createFolder({
        name,
        emoji,
        color,
        parentFolderId: folderId || null,
      });
      newFolderModalRef.current?.close();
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
      const color = (formData.get("color") as string) || null;

      await createSet({
        name,
        color,
        parentFolderId: folderId || null,
      });
      newSetModalRef.current?.close();
    },
    {
      successMessage: "Set created successfully",
      loadingMessage: "Creating set...",
    }
  );

  return (
    <section className="fab">
      <Modal
        activator={<Button icon="add" format="large" color="primary" />}
        ref={newContentModalRef}
      >
        <h2 className="heading heading--large">Create new</h2>
        <p className="note">Choose which type of content you want to create.</p>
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
        <form className="form" onSubmit={handleCreateFolder.execute}>
          <Input type="text" name="name" label="Name" icon="title" required />
          <Input type="text" name="emoji" label="Emoji" icon="emoji_emotions" />
          <Input type="text" name="color" label="Color" icon="palette" />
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
        <h2 className="heading heading--large">Create new set</h2>
        <p className="note">Sets are used to organize your cards.</p>
        <form className="form" onSubmit={handleCreateSet.execute}>
          <Input type="text" name="name" label="Name" icon="title" required />
          <Input type="text" name="color" label="Color" icon="palette" />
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
