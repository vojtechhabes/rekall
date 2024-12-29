interface FolderProps {
  emoji?: string;
  name: string;
  detailsButtonAction: () => void;
}

const Folder = ({ emoji = "📁", name, detailsButtonAction }: FolderProps) => {
  return (
    <article className="library-content-list__folder">
      <span className="library-content-list__folder__emoji">{emoji}</span>
      <span className="library-content-list__folder__name">{name}</span>
      <section className="actions">
        <button
          className="button button--container button--small-icon"
          onClick={detailsButtonAction}
        >
          <i className="material-symbols-rounded">more_vert</i>
        </button>
      </section>
    </article>
  );
};

export default Folder;
