import { Link } from "react-router";

interface SetProps {
  name: string;
  description?: string;
  detailsButtonAction: () => void;
  actionButtonLink: string;
  actionButtonIcon: string;
}

const Set = ({
  name,
  description,
  detailsButtonAction,
  actionButtonLink,
  actionButtonIcon,
}: SetProps) => {
  return (
    <article className="library-content-list__set">
      <div className="library-content-list__set__text">
        <span className="library-content-list__set__name">{name}</span>
        {description && (
          <span className="library-content-list__set__description">
            {description}
          </span>
        )}
      </div>
      <section className="actions">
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
