
import "./FooterPages.css";
import arrow from "../../assets/images/arrow-left-circle.svg";
import { useNavigate } from "react-router-dom";

function FooterPageLayout({ titulo, children }) {
  const navigate = useNavigate();

  return (
    <div className="footer-page">
      <div className="footer-page-header">
        <div
          className="footer-volver"
          onClick={() => navigate(-1)}
        >
          <img src={arrow} alt="Volver" />
          <span>Volver</span>
        </div>
      </div>

      <main className="footer-page-content">
        <h1>{titulo}</h1>
        {children}
      </main>
    </div>
  );
}

export default FooterPageLayout;
