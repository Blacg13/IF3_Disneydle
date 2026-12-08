import style from "./Quizz.module.css";
import { useState } from "react";
import { useCombobox } from "downshift";

interface GuessboxProps {
  /** Toutes les réponses possibles. */
  items: string[];
  /** Réponses déjà proposées : elles disparaissent des suggestions. */
  guessed: string[];
  onGuess: (item: string) => void;
  label: string;
  placeholder: string;
  disabled?: boolean;
}

/** Ignore la casse et les accents : « helene » trouve « Hélène ». */
function normalize(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

const Guessbox = ({ items, guessed, onGuess, label, placeholder, disabled = false }: GuessboxProps) => {
  const [inputValue, setInputValue] = useState("");

  const remaining = items.filter((item) => !guessed.includes(item));
  const filteredItems = inputValue
    ? remaining.filter((item) => normalize(item).includes(normalize(inputValue)))
    : remaining;

  const { isOpen, highlightedIndex, getLabelProps, getMenuProps, getInputProps, getItemProps } = useCombobox({
    items: filteredItems,
    inputValue,
    selectedItem: null,
    itemToString: (item) => item ?? "",
    onInputValueChange: ({ inputValue, type }) => {
      // Après un choix, Downshift remet le texte de l'élément : on vide plutôt le champ.
      if (type !== useCombobox.stateChangeTypes.ItemClick && type !== useCombobox.stateChangeTypes.InputKeyDownEnter) {
        setInputValue(inputValue ?? "");
      }
    },
    onSelectedItemChange: ({ selectedItem }) => {
      if (selectedItem) {
        onGuess(selectedItem);
        setInputValue("");
      }
    },
  });

  return (
    <div className={style.guessbox}>
      <label className={style.visuallyHidden} {...getLabelProps()}>
        {label}
      </label>
      <input placeholder={placeholder} disabled={disabled} {...getInputProps()} />
      <ul className={style.optionsList} {...getMenuProps()}>
        {isOpen && !disabled &&
          filteredItems.map((item, index) => (
            <li
              key={item}
              className={highlightedIndex === index ? style.highlighted : undefined}
              {...getItemProps({ item, index })}
            >
              {item}
            </li>
          ))}
        {isOpen && !disabled && filteredItems.length === 0 && (
          <li className={style.empty} aria-disabled="true">
            Aucune réponse ne correspond
          </li>
        )}
      </ul>
    </div>
  );
};

export default Guessbox;
