import { CSSProperties } from "react";
import { useNavigate } from "react-router";
import Button from "./Button";

interface FolderProps {
  link: string;
  emoji?: string;
  name: string;
  customColor?: string;
}

const Folder = ({ link, emoji = "📁", name, customColor }: FolderProps) => {
  const navigate = useNavigate();
  return (
    <article
      className="folder"
      onClick={() => navigate(link)}
      style={
        customColor ? ({ "--custom-color": customColor } as CSSProperties) : {}
      }
    >
      <span className="folder__emoji">{emoji}</span>
      <span className="folder__name">{name}</span>
      <section className="folder__actions" onClick={(e) => e.stopPropagation()}>
        <Button icon="more_vert" format="small" color="transparent" />
      </section>
    </article>
  );
};

export default Folder;
