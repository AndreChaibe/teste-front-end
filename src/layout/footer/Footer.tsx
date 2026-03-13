import "./footer.scss";
import logo from "../../assets/images/logo.svg";
import InstagramIcon from "../../assets/icons/instagram.svg";
import FacebookIcon from "../../assets/icons/facebook.svg";
import LinkedinIcon from "../../assets/icons/linkedin.svg";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__top">
                <div className="footer__brand">
                    <img
                        src={logo}
                        alt="Econverse"
                        className="footer__logo"
                    />
                    <p className="footer__description">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    </p>
                    <ul className="footer__social">
                        <li>
                            <a href="#" aria-label="Instagram">
                                <img src={InstagramIcon} alt="Logo do Instagram" />
                            </a>
                        </li>
                        <li>
                            <a href="#" aria-label="Facebook">
                                <img src={FacebookIcon} alt="Logo do Facebook" />
                            </a>
                        </li>
                        <li>
                            <a href="#" aria-label="LinkedIn">
                                <img src={LinkedinIcon} alt="Logo do LinkedIn" />
                            </a>
                        </li>
                    </ul>
                </div>

                <div className="footer__links">
                    <nav className="footer__nav" aria-label="Institucional">
                        <h3 className="footer__nav-title">Institucional</h3>
                        <ul className="footer__nav-list">
                            <li><a href="#">Sobre Nós</a></li>
                            <li><a href="#">Movimento</a></li>
                            <li><a href="#">Trabalhe conosco</a></li>
                        </ul>
                    </nav>

                    <nav className="footer__nav" aria-label="Ajuda">
                        <h3 className="footer__nav-title">Ajuda</h3>
                        <ul className="footer__nav-list">
                            <li><a href="#">Suporte</a></li>
                            <li><a href="#">Fale Conosco</a></li>
                            <li><a href="#">Perguntas Frequentes</a></li>
                        </ul>
                    </nav>

                    <nav className="footer__nav" aria-label="Termos">
                        <h3 className="footer__nav-title">Termos</h3>
                        <ul className="footer__nav-list">
                            <li><a href="#">Termos e Condições</a></li>
                            <li><a href="#">Política de Privacidade</a></li>
                            <li><a href="#">Troca e Devolução</a></li>
                        </ul>
                    </nav>
                </div>
            </div>

            <div className="footer__bottom">
                <p className="footer__copyright">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
            </div>
        </footer>
    );
};

export default Footer;