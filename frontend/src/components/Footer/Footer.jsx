
import instagram from "../../assets/images/instagram.svg";
import twitter from "../../assets/images/twitter.svg";
import facebook from "../../assets/images/facebook.svg";
import youtube from "../../assets/images/youtube.svg";
import pinterest from "../../assets/images/pinterest.svg";
import tiktok from "../../assets/images/tiktok.svg";
import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      {/* COLUMNAS */}
      <div className="footer-columna">
        <Link to="/sobre-nosotros">Sobre nosotros</Link>
        <Link to="/contacto">Contactos</Link>
      </div>

      <div className="footer-columna">
        <Link to="/preguntas-frecuentes">Preguntas frecuentes</Link>
        <Link to="/envios">Política de envíos</Link>
      </div>

      <div className="footer-columna">
        <Link to="/aviso-legal">Información legal</Link>
        <Link to="/terminos-condiciones">Suscripciones</Link>
      </div>

      {/* ICONOS */}
      <div className="footer-iconos">
        <img src={instagram} alt="instagram" className="icono-red-social" />
        <img src={twitter} alt="twitter" className="icono-red-social" />
        <img src={facebook} alt="facebook" className="icono-red-social" />
        <img src={youtube} alt="youtube" className="icono-red-social" />
        <img src={pinterest} alt="pinterest" className="icono-red-social" />
        <img src={tiktok} alt="tiktok" className="icono-red-social" />
      </div>
    </footer>
  );
}

export default Footer;
