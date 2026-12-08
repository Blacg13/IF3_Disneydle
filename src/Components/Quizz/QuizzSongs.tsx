import jsonData from "../../data/songs.json";
import style from "./Quizz.module.css";
import Guessbox from "./Guessbox";
import Victory from "./Victory";
import GuessList from "./GuessList";
import { pickDaily } from "../../utils/daily";
import { useDailyGame } from "../../hooks/useDailyGame";

interface Song {
  title: string;
  movie: string;
  youtubeId: string;
}

const songs: Song[] = jsonData;
const titles = songs.map((song) => song.title).sort((a, b) => a.localeCompare(b, "en"));

/** Flou de la vidéo selon le nombre d'erreurs : plus on se trompe, plus l'image se dévoile. */
const BLUR_STEPS = [28, 20, 14, 9, 5, 2];

const QuizzSongs = () => {
  const daily = pickDaily(songs, "songs");
  const { guesses, won, addGuess } = useDailyGame("songs", daily.title);
  const mistakes = guesses.filter((guess) => guess !== daily.title).length;
  const blur = won ? 0 : BLUR_STEPS[Math.min(mistakes, BLUR_STEPS.length - 1)];

  return (
    <>
      <section className={style.song}>
        <h2>Quel est le titre de cette chanson (en anglais) ?</h2>
        <p>
          Lance la vidéo et écoute. L'image est floue, et elle se dévoile un peu à chaque erreur.
          {!won && mistakes >= 3 && (
            <>
              {" "}
              Indice : elle vient du film <strong>{daily.movie}</strong>.
            </>
          )}
        </p>
        <div className={style.player} style={{ filter: `blur(${blur}px)` }}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${daily.youtubeId}?rel=0`}
            title={won ? `${daily.title}, ${daily.movie}` : "Chanson mystère"}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>
      {won ? (
        <Victory answer={`${daily.title} (${daily.movie})`} tries={guesses.length} />
      ) : (
        <Guessbox
          items={titles}
          guessed={guesses}
          onGuess={addGuess}
          label="Titre de la chanson"
          placeholder="Devine la chanson !"
        />
      )}
      <GuessList guesses={guesses} answer={daily.title} />
    </>
  );
};

export default QuizzSongs;
