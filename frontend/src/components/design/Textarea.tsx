import TextareaAutosize, {
  TextareaAutosizeProps,
} from "react-textarea-autosize";

interface TextareaProps extends TextareaAutosizeProps {
  label?: string;
}

const Textarea = ({ label = "Label", ...rest }: TextareaProps) => {
  return (
    <section className="textarea-container">
      <label className="textarea-container__label">{label}</label>
      <TextareaAutosize minRows={3} {...rest} />
    </section>
  );
};

export default Textarea;
