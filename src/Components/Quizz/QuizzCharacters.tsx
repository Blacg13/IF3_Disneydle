import jsonData from "../../data/characters.json";
import style from "./Quizz.module.css";
import Guessbox from "./Guessbox";
import Victory from "./Victory";
import { pickDaily } from "../../utils/daily";
import { useDailyGame } from "../../hooks/useDailyGame";

interface Character {
  name: string;
  movie: string;
  clothingColors: string[];
  role: string;
  parutionYear: number;
  gender: string;
  hairColors: string[];
  species: string;
  continent: string;
}

type Verdict = "correct" | "partial" | "incorrect";

const characters: Character[] = jsonData.characters;
const names = characters.map((character) => character.name).sort((a, b) => a.localeCompare(b, "fr"));

function compareText(guess: string, answer: string): Verdict {
  return guess === answer ? "correct" : "incorrect";
}

/** Vert si toutes les couleurs sont les mêmes, orange si au moins une est commune. */
function compareList(guess: string[], answer: string[]): Verdict {
  const common = guess.filter((value) => answer.includes(value));
  if (common.length === guess.length && guess.length === answer.length) return "correct";
  return common.length > 0 ? "partial" : "incorrect";
}

const verdictLabel: Record<Verdict, string> = {
  correct: "juste",
  partial: "en partie juste",
  incorrect: "faux",
};

interface CellProps {
  verdict: Verdict;
  children: React.ReactNode;
  hint?: string;
}

const Cell = ({ verdict, children, hint }: CellProps) => (
  <td className={style[verdict]}>
    {children}
    {hint && <span aria-hidden="true"> {hint}</span>}
    <span className={style.visuallyHidden}>
      {" "}
      ({verdictLabel[verdict]}
      {hint === "↑" && ", c'est plus récent"}
      {hint === "↓" && ", c'est plus ancien"})
    </span>
  </td>
);

const QuizzCharacters = () => {
  const daily = pickDaily(characters, "characters");
  const { guesses, won, addGuess } = useDailyGame("characters", daily.name);
  const guessedCharacters = guesses
    .map((name) => characters.find((character) => character.name === name))
    .filter((character): character is Character => Boolean(character))
    .reverse();

  return (
    <>
      <section className={style.character}>
        <h2>Devine le personnage Disney du jour !</h2>
        <p>
          Propose un personnage : chaque case devient <span className={style.legendCorrect}>verte</span> si elle est
          juste, <span className={style.legendPartial}>orange</span> si elle l'est en partie, et une flèche te dit si
          le film est plus récent (↑) ou plus ancien (↓).
        </p>
      </section>
      {won ? (
        <Victory answer={daily.name} tries={guesses.length} />
      ) : (
        <Guessbox
          items={names}
          guessed={guesses}
          onGuess={addGuess}
          label="Ta réponse"
          placeholder="Devine le personnage !"
        />
      )}
      {guessedCharacters.length > 0 && (
        <div className={style.tableWrapper} tabIndex={0} aria-label="Tes essais, défile horizontalement si besoin">
          <table className={style.clues}>
            <caption className={style.visuallyHidden}>Tes essais et leurs indices</caption>
            <thead>
              <tr>
                <th scope="col">Personnage</th>
                <th scope="col">Film</th>
                <th scope="col">Rôle</th>
                <th scope="col">Genre</th>
                <th scope="col">Espèce</th>
                <th scope="col">Tenue</th>
                <th scope="col">Cheveux</th>
                <th scope="col">Année</th>
                <th scope="col">Continent</th>
              </tr>
            </thead>
            <tbody>
              {guessedCharacters.map((guess) => (
                <tr key={guess.name}>
                  <th scope="row" className={style[compareText(guess.name, daily.name)]}>
                    {guess.name}
                  </th>
                  <Cell verdict={compareText(guess.movie, daily.movie)}>{guess.movie}</Cell>
                  <Cell verdict={compareText(guess.role, daily.role)}>{guess.role}</Cell>
                  <Cell verdict={compareText(guess.gender, daily.gender)}>{guess.gender}</Cell>
                  <Cell verdict={compareText(guess.species, daily.species)}>{guess.species}</Cell>
                  <Cell verdict={compareList(guess.clothingColors, daily.clothingColors)}>
                    {guess.clothingColors.join(", ")}
                  </Cell>
                  <Cell verdict={compareList(guess.hairColors, daily.hairColors)}>{guess.hairColors.join(", ")}</Cell>
                  <Cell
                    verdict={guess.parutionYear === daily.parutionYear ? "correct" : "incorrect"}
                    hint={
                      guess.parutionYear === daily.parutionYear ? undefined : daily.parutionYear > guess.parutionYear ? "↑" : "↓"
                    }
                  >
                    {guess.parutionYear}
                  </Cell>
                  <Cell verdict={compareText(guess.continent, daily.continent)}>{guess.continent}</Cell>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default QuizzCharacters;
