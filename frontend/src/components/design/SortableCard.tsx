import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Textarea from "./Textarea";
import Button from "./Button";

interface SortableCardProps {
  id: string;
  front: string;
  back: string;
  onUpdate: (e: React.ChangeEvent<HTMLTextAreaElement>, id: string) => void;
  onDelete?: (id: string) => void;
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
        <Textarea
          label="Front"
          defaultValue={front}
          name="front"
          onChange={(e) => onUpdate(e, id)}
        />
        <Textarea
          label="Back"
          defaultValue={back}
          name="back"
          onChange={(e) => onUpdate(e, id)}
        />
        <section className="cards-edit-list__actions">
          {onDelete && (
            <Button
              format="normal"
              color="secondary"
              icon="delete"
              onClick={() => onDelete(id)}
            />
          )}
          <Button
            format="normal"
            color="secondary"
            icon="drag_indicator"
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
