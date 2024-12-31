import { useNavigate } from "react-router";
import Button from "./Button";

interface FolderProps {
  link: string;
  emoji?: string;
  name: string;
}

const Folder = ({ link, emoji = "📁", name }: FolderProps) => {
  const navigate = useNavigate();
  return (
    <article className="folder" onClick={() => navigate(link)}>
      <span className="folder__emoji">{emoji}</span>
      <span className="folder__name">{name}</span>
      <section className="actions" onClick={(e) => e.stopPropagation()}>
        <Button icon="more_vert" format="small" color="container" />
      </section>
    </article>
  );
};

export default Folder;
