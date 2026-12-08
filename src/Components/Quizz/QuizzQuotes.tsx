import jsonData from "../../data/quotes.json";
import style from "./Quizz.module.css";
import Guessbox from "./Guessbox";
import Victory from "./Victory";
import GuessList from "./GuessList";
import { pickDaily } from "../../utils/daily";
import { useDailyGame } from "../../hooks/useDailyGame";

const quotes = jsonData.quotesFR;
const characters = [...new Set(quotes.map((quote) => quote.character))].sort((a, b) => a.localeCompare(b, "fr"));

const QuizzQuotes = () => {
  const dailyQuote = pickDaily(quotes, "quotes");
  const { guesses, won, addGuess } = useDailyGame("quotes", dailyQuote.character);

  return (
    <>
      <section className={style.quote}>
        <h2>De quel personnage est cette citation ?</h2>
        <blockquote>« {dailyQuote.content} »</blockquote>
      </section>
      {won ? (
        <Victory answer={dailyQuote.character} tries={guesses.length} />
      ) : (
        <Guessbox
          items={characters}
          guessed={guesses}
          onGuess={addGuess}
          label="Ta réponse"
          placeholder="Devine le personnage !"
        />
      )}
      <GuessList guesses={guesses} answer={dailyQuote.character} />
    </>
  );
};

export default QuizzQuotes;
