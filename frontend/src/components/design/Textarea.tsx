import { useRef } from "react";
import TextareaAutosize, {
  TextareaAutosizeProps,
} from "react-textarea-autosize";

interface TextareaProps extends TextareaAutosizeProps {
  label?: string;
}

const Textarea = ({ label = "Label", ...rest }: TextareaProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleContainerClick = () => {
    textareaRef.current?.focus();
  };

  return (
    <section className="textarea-container" onClick={handleContainerClick}>
      <label className="textarea-container__label">{label}</label>
      <TextareaAutosize ref={textareaRef} minRows={3} {...rest} />
    </section>
  );
};

export default Textarea;
