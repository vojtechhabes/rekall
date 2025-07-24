import { useState, useRef, useEffect } from "react";
import Picker from "@emoji-mart/react";
import data from "@emoji-mart/data";
import Button from "./Button";
import { createPortal } from "react-dom";

interface EmojiPickerProps {
  selectedEmoji: string | null;
  defaultEmoji?: string;
  onEmojiSelect: (emoji: string | null) => void;
}

const EmojiPicker = ({
  selectedEmoji,
  defaultEmoji = "📁",
  onEmojiSelect,
}: EmojiPickerProps) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [popupPosition, setPopupPosition] = useState({ top: 0, left: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);

  const handleEmojiClick = (emoji: { native: string } | null) => {
    setShowEmojiPicker(false);
    onEmojiSelect(emoji ? emoji.native : null);
  };

  useEffect(() => {
    if (showEmojiPicker && buttonRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      const pickerHeight = 288;
      const spacing = 8;
      const viewportHeight = window.innerHeight;

      const spaceBelow = viewportHeight - buttonRect.bottom;
      const shouldPositionAbove = spaceBelow < pickerHeight + spacing;

      setPopupPosition({
        top: shouldPositionAbove
          ? buttonRect.top + window.scrollY - pickerHeight - spacing
          : buttonRect.bottom + window.scrollY + spacing,
        left: buttonRect.left + window.scrollX,
      });
    }
  }, [showEmojiPicker]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        showEmojiPicker &&
        buttonRef.current &&
        pickerRef.current &&
        !buttonRef.current.contains(event.target as Node) &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setShowEmojiPicker(false);
      }
    };

    if (showEmojiPicker) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showEmojiPicker]);

  return (
    <section className="emoji-picker">
      <button
        ref={buttonRef}
        className={
          "emoji-picker__activator" +
          (showEmojiPicker ? " emoji-picker__activator--active" : "")
        }
        type="button"
        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
      >
        {selectedEmoji || defaultEmoji}
      </button>

      {showEmojiPicker &&
        createPortal(
          <div
            ref={pickerRef}
            className="emoji-picker__popup-container"
            style={{
              top: `${popupPosition.top}px`,
              left: `${popupPosition.left}px`,
            }}
          >
            <Button
              icon="refresh"
              format="normal"
              color="primary"
              onClick={() => {
                setShowEmojiPicker(false);
                onEmojiSelect(null);
              }}
            />
            <Picker
              data={data}
              onEmojiSelect={handleEmojiClick}
              emojiButtonRadius="0.7rem"
              dynamicWidth={false}
              maxFrequentRows={2}
              perLine={7}
              previewPosition="none"
              skinTonePosition="none"
              theme="dark"
            />
          </div>,
          document.getElementById("root") || document.body
        )}
    </section>
  );
};

export default EmojiPicker;
