import { createHashRouter } from "react-router-dom";
import App from "./App";
import QuizMenu from "./Components/QuizMenu/QuizMenu";
import QuizzCharacters from "./Components/Quizz/QuizzCharacters";
import QuizzQuotes from "./Components/Quizz/QuizzQuotes";
import QuizzSongs from "./Components/Quizz/QuizzSongs";

// Routeur « hash » (adresses en /#/quotes) : il fonctionne sur GitHub Pages
// sans page 404 spéciale, quel que soit le nom du dépôt.
const routes = createHashRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <QuizMenu /> },
      { path: "characters", element: <QuizzCharacters /> },
      { path: "quotes", element: <QuizzQuotes /> },
      { path: "songs", element: <QuizzSongs /> },
    ],
  },
]);

export default routes;
