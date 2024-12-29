import { Link } from "react-router";
import { useNavigate } from "react-router";

interface SetProps {
  link: string;
  name: string;
  description?: string;
  detailsButtonAction: () => void;
  actionButtonLink: string;
  actionButtonIcon: string;
}

const Set = ({
  link,
  name,
  description,
  detailsButtonAction,
  actionButtonLink,
  actionButtonIcon,
}: SetProps) => {
  const navigate = useNavigate();
  return (
    <article className="set" onClick={() => navigate(link)}>
      <div className="set__text">
        <span className="set__name">{name}</span>
        {description && <span className="set__description">{description}</span>}
      </div>
      <section className="actions" onClick={(e) => e.stopPropagation()}>
        <button
          className="button button--container button--small-icon"
          onClick={detailsButtonAction}
        >
          <i className="material-symbols-rounded">more_vert</i>
        </button>
        <Link
          className="button button--primary button--normal-icon"
          to={actionButtonLink}
        >
          <i className="material-symbols-rounded">{actionButtonIcon}</i>
        </Link>
      </section>
    </article>
  );
};

export default Set;
