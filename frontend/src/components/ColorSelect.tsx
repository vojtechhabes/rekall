import { MouseEvent } from "react";

interface ColorSelectProps {
  selectedColor: string | null;
  onColorSelect: (color: string | null) => void;
}

const ColorSelect = ({ selectedColor, onColorSelect }: ColorSelectProps) => {
  const handleChooseColor = (e: MouseEvent<HTMLButtonElement>) => {
    if (
      (e.target as HTMLButtonElement).classList.contains(
        "color-select__button--active"
      )
    ) {
      onColorSelect(null);
    } else {
      const buttonColor = (e.target as HTMLButtonElement).style.backgroundColor;
      const hexColor = rgbToHex(buttonColor);
      onColorSelect(hexColor);
    }
  };

  const rgbToHex = (rgb: string) => {
    const rgbValues = rgb.match(/\d+/g) as string[];
    return `#${(
      (1 << 24) +
      (parseInt(rgbValues[0]) << 16) +
      (parseInt(rgbValues[1]) << 8) +
      parseInt(rgbValues[2])
    )
      .toString(16)
      .slice(1)
      .toUpperCase()}`;
  };

  const colors = [
    "#F04141",
    "#FF7A17",
    "#F7CB11",
    "#25BA20",
    "#14CDDE",
    "#1369F2",
    "#FF4DC1",
    "#9300C4",
    "#D4D4D4",
  ];

  return (
    <section className="color-select">
      {colors.map((color, index) => (
        <button
          key={index}
          className={`color-select__button ${
            selectedColor === color ? "color-select__button--active" : ""
          }`}
          style={{ backgroundColor: color }}
          type="button"
          onClick={handleChooseColor}
        ></button>
      ))}
    </section>
  );
};

export default ColorSelect;
