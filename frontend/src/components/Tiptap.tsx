import { useEditor, EditorContent } from "@tiptap/react";

import Document from "@tiptap/extension-document";
import Paragraph from "@tiptap/extension-paragraph";
import Text from "@tiptap/extension-text";
import Bold from "@tiptap/extension-bold";
import Italic from "@tiptap/extension-italic";
import Underline from "@tiptap/extension-underline";
import BulletList from "@tiptap/extension-bullet-list";
import ListItem from "@tiptap/extension-list-item";
import OrderedList from "@tiptap/extension-ordered-list";
import { useState } from "react";
import Button from "./design/Button";

const extensions = [
  Document,
  Paragraph,
  Text,
  Bold,
  Italic,
  Underline,
  BulletList,
  ListItem,
  OrderedList,
];

interface TiptapProps {
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
}

const Tiptap = ({ value = "<p></p>", onChange, label }: TiptapProps) => {
  const [isFocused, setIsFocused] = useState(false);

  const editor = useEditor({
    extensions,
    content: value,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange?.(html);
    },
    onFocus: () => {
      setIsFocused(true);
    },
    onBlur: () => {
      setIsFocused(false);
    },
  });

  const handleFormatClick = (format: string) => {
    if (!editor) return;

    switch (format) {
      case "bold":
        editor.chain().focus().toggleBold().run();
        break;
      case "italic":
        editor.chain().focus().toggleItalic().run();
        break;
      case "underline":
        editor.chain().focus().toggleUnderline().run();
        break;
      case "bulletList":
        editor.chain().focus().toggleBulletList().run();
        break;
      case "orderedList":
        editor.chain().focus().toggleOrderedList().run();
        break;
    }
  };

  const handleMenuMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  const handleContainerClick = () => {
    if (editor) {
      editor.commands.focus();
    }
  };

  return (
    <>
      <section className="tiptap-container" onClick={handleContainerClick}>
        {label && <label className="tiptap-container__label">{label}</label>}
        <EditorContent editor={editor} />
        {isFocused && (
          <section
            className="tiptap-container__menu"
            onMouseDown={handleMenuMouseDown}
          >
            <Button
              format="normal"
              color={editor?.isActive("bold") ? "primary" : "background"}
              icon="format_bold"
              onClick={() => handleFormatClick("bold")}
            />
            <Button
              format="normal"
              color={editor?.isActive("italic") ? "primary" : "background"}
              icon="format_italic"
              onClick={() => handleFormatClick("italic")}
            />
            <Button
              format="normal"
              color={editor?.isActive("underline") ? "primary" : "background"}
              icon="format_underlined"
              onClick={() => handleFormatClick("underline")}
            />
            <Button
              format="normal"
              color={editor?.isActive("bulletList") ? "primary" : "background"}
              icon="format_list_bulleted"
              onClick={() => handleFormatClick("bulletList")}
            />
            <Button
              format="normal"
              color={editor?.isActive("orderedList") ? "primary" : "background"}
              icon="format_list_numbered"
              onClick={() => handleFormatClick("orderedList")}
            />
          </section>
        )}
      </section>
    </>
  );
};

export default Tiptap;
