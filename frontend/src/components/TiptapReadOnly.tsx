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
import { useEffect } from "react";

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

interface TiptapReadOnlyProps {
  value?: string;
}

const TiptapReadOnly = ({ value = "<p></p>" }: TiptapReadOnlyProps) => {
  const editor = useEditor({
    extensions,
    content: value,
    editable: false,
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [editor, value]);

  return <EditorContent editor={editor} />;
};

export default TiptapReadOnly;
