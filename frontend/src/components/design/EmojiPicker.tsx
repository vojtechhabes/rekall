import { useState } from "react";
import Picker from "@emoji-mart/react";
import data from "@emoji-mart/data";

interface EmojiPickerProps {
  selectedEmoji: string;
  defaultEmoji?: string;
  onEmojiSelect: (emoji: string) => void;
}

const EmojiPicker = ({
  selectedEmoji,
  defaultEmoji = "📁",
  onEmojiSelect,
}: EmojiPickerProps) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleEmojiClick = (emoji: { native: string }) => {
    setShowEmojiPicker(false);
    onEmojiSelect(emoji.native);
  };

  return (
    <section className="emoji-picker">
      <button
        className="emoji-picker__activator"
        type="button"
        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
      >
        {selectedEmoji || defaultEmoji}
      </button>

      {showEmojiPicker && (
        <div className="emoji-picker__popup-container">
          <Picker
            data={data}
            onEmojiSelect={handleEmojiClick}
            emojiButtonRadius="0.7rem"
            dynamicWidth={false}
            maxFrequentRows={2}
            perLine={6}
            previewPosition="none"
            skinTonePosition="none"
            theme="dark"
          />
        </div>
      )}
    </section>
  );
};

export default EmojiPicker;
