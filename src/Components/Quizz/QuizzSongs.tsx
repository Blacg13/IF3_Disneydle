import style from "./Quizz.module.css";
import { Link } from "react-router-dom";

/*
 * Quiz en pause : pour faire deviner une chanson sans en révéler le titre, il
 * fallait flouter ou masquer le lecteur YouTube, ce que les conditions
 * d'utilisation de YouTube interdisent. Les chansons (titres français et
 * originaux) restent prêtes dans src/data/songs.json pour une future version.
 */
const QuizzSongs = () => (
  <section className={style.song}>
    <h2>Le quiz Chansons est en pause</h2>
    <p>
      Pour te faire deviner une chanson sans dévoiler son titre, il aurait fallu flouter ou cacher la vidéo YouTube.
      Or les conditions d'utilisation de YouTube interdisent de modifier ou de masquer leur lecteur vidéo.
    </p>
    <p>On préfère donc mettre ce quiz de côté en attendant une meilleure idée. Merci de ta patience ✨</p>
    <p>
      En attendant, essaie de deviner le <Link to="/characters">personnage</Link> ou la{" "}
      <Link to="/quotes">citation</Link> du jour !
    </p>
  </section>
);

export default QuizzSongs;
