import { useNavigate } from "react-router";

interface FolderProps {
  link: string;
  emoji?: string;
  name: string;
  detailsButtonAction: () => void;
}

const Folder = ({
  link,
  emoji = "📁",
  name,
  detailsButtonAction,
}: FolderProps) => {
  const navigate = useNavigate();
  return (
    <article className="folder" onClick={() => navigate(link)}>
      <span className="folder__emoji">{emoji}</span>
      <span className="folder__name">{name}</span>
      <section className="actions" onClick={(e) => e.stopPropagation()}>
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
