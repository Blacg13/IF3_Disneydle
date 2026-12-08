import { Link } from "react-router-dom";
import style from "./QuizMenu.module.css";

const quizzes: { to: string; label: string; paused?: boolean }[] = [
  { to: "/characters", label: "Personnages" },
  { to: "/quotes", label: "Citations" },
  { to: "/songs", label: "Chansons", paused: true },
];

const QuizMenu = () => (
  <>
    <h2>Devine les personnages Disney !</h2>
    <nav className={style.quizznav} aria-label="Choix du quiz">
      <ul>
        {quizzes.map((quiz) => (
          <li key={quiz.to}>
            <Link to={quiz.to}>
              {quiz.label}
              {quiz.paused && <small className={style.paused}> (en pause)</small>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
    <p className={style.daily}>Une nouvelle énigme chaque jour, à minuit.</p>
  </>
);

export default QuizMenu;
