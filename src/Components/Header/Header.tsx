import style from "./Header.module.css";
import { Link } from "react-router-dom";

const Header = () => (
  <header className={style.header}>
    <h1 className={style.title}>
      <Link to="/" aria-label="Disneydle, retour au menu">
        Disneydle
      </Link>
    </h1>
  </header>
);

export default Header;
