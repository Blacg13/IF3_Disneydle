import style from "./Quizz.module.css";

interface GuessListProps {
  guesses: string[];
  answer: string;
}

/** Liste des essais, le plus récent en haut, en vert si juste et en rouge sinon. */
const GuessList = ({ guesses, answer }: GuessListProps) => (
  <ol className={style.selectedList} aria-label="Tes essais" reversed>
    {[...guesses].reverse().map((guess) => (
      <li key={guess} className={guess === answer ? style.correct : style.incorrect}>
        {guess} <span aria-hidden="true">{guess === answer ? "✔" : "✘"}</span>
        <span className={style.visuallyHidden}>{guess === answer ? " : juste" : " : faux"}</span>
      </li>
    ))}
  </ol>
);

export default GuessList;
