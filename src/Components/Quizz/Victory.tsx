import style from "./Quizz.module.css";
import { Link } from "react-router-dom";

interface VictoryProps {
  answer: string;
  tries: number;
}

const Victory = ({ answer, tries }: VictoryProps) => (
  <section className={style.victory} role="status">
    <h3>✨ Bravo ! ✨</h3>
    <p>
      C'était <strong>{answer}</strong>, trouvé en {tries} essai{tries > 1 ? "s" : ""}.
    </p>
    <p>Reviens demain pour une nouvelle énigme, ou essaie un autre quiz.</p>
    <Link to="/">Retour au menu</Link>
  </section>
);

export default Victory;
