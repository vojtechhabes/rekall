import { CSSProperties } from "react";
import { useNavigate } from "react-router";
import Button from "./Button";

interface SetProps {
  link: string;
  name: string;
  description?: string;
  actionButtonLink: string;
  actionButtonIcon: string;
  customColor?: string;
}

const Set = ({
  link,
  name,
  description,
  actionButtonLink,
  actionButtonIcon,
  customColor,
}: SetProps) => {
  const navigate = useNavigate();
  return (
    <article
      className="set"
      onClick={() => navigate(link)}
      style={
        customColor ? ({ "--custom-color": customColor } as CSSProperties) : {}
      }
    >
      <div className="set__text">
        <span className="set__name">{name}</span>
        {description && <span className="set__description">{description}</span>}
      </div>
      <section className="set__actions" onClick={(e) => e.stopPropagation()}>
        {/*
        <Button icon="more_vert" format="small" color="transparent" />
        */}
        <Button
          icon={actionButtonIcon}
          format="normal"
          color="primary"
          to={actionButtonLink}
        />
      </section>
    </article>
  );
};

export default Set;
