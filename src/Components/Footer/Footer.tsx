import style from "./Footer.module.css";
import githubLogo from "../../assets/github.png";

const Footer = () => (
  <footer className={style.footer}>
    <p>
      ✨ Développé avec amour par{" "}
      <a href="https://github.com/Dj3ni" target="_blank" rel="noreferrer">
        <img src={githubLogo} alt="" />
        Jenny
      </a>{" "}
      et{" "}
      <a href="https://github.com/Blacg13" target="_blank" rel="noreferrer">
        <img src={githubLogo} alt="" />
        Béné
      </a>{" "}
      ✨
    </p>
    <p>
      Merci à Misti's Fonts pour la police « Random Wednesday » et à Justin Callaghan pour la police « Waltograph ».
      Merci à cet artiste que je n'ai pas retrouvé pour son image de château, qui a été agrandie grâce à un générateur
      d'image. Merci à Béné pour les bordures du menu. Merci à{" "}
      <a href="https://pokedle.net/" target="_blank" rel="noreferrer">
        Pimeko
      </a>{" "}
      pour son idée originale.
    </p>
    <p>Disney n'approuve ni ne sponsorise ce projet.</p>
  </footer>
);

export default Footer;
