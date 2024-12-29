interface FolderProps {
  emoji?: string;
  name?: string;
  buttonAction?: () => void;
}

const Folder = ({
  emoji = "📁",
  name = "Untitled folder",
  buttonAction,
}: FolderProps) => {
  return (
    <article className="folder-list__folder">
      <span className="folder-list__folder__emoji">{emoji}</span>
      <span className="folder-list__folder__name">{name}</span>
      <button
        className="button button--container button--small-icon"
        onClick={buttonAction}
      >
        <i className="material-symbols-rounded">more_vert</i>
      </button>
    </article>
  );
};

export default Folder;
