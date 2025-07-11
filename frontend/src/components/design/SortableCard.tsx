import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Button from "./Button";
import Tiptap from "../Tiptap";

interface SortableCardProps {
  id: string;
  front: string;
  back: string;
  onUpdate: (id: string, field: "front" | "back", value: string) => void;
  onDelete: (id: string) => void;
  onAddAfter: () => void;
  index: number;
}

const SortableCard = ({
  id,
  front,
  back,
  onUpdate,
  onDelete,
  onAddAfter,
}: SortableCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1 : "auto",
  };

  return (
    <li>
      <article className="cards-edit-list__card" ref={setNodeRef} style={style}>
        <Tiptap
          value={front}
          onChange={(value) => onUpdate(id, "front", value)}
          label="Front"
        />
        <Tiptap
          value={back}
          onChange={(value) => onUpdate(id, "back", value)}
          label="Back"
        />
        <section className="cards-edit-list__actions">
          <Button
            format="normal"
            color="background"
            icon="delete"
            onClick={() => onDelete(id)}
          />
          <Button
            format="normal"
            color="background"
            icon="drag_indicator"
            style={{ touchAction: "none" }}
            {...attributes}
            {...listeners}
          />
        </section>
        <button
          className="button button--primary button--small cards-edit-list__add-card"
          onClick={onAddAfter}
        >
          <i className="material-symbols-rounded button__icon">add</i>
        </button>
      </article>
    </li>
  );
};

export default SortableCard;
