import "./header.scss";
import SearchBar from "../../components/SearchBar";

import logo from "../../assets/images/logo.svg";

import shieldCheckIcon from "../../assets/icons/shieldCheck.svg";
import truckIcon from "../../assets/icons/truck.svg";
import creditCardIcon from "../../assets/icons/creditCard.svg";
import inboxIcon from "../../assets/icons/inbox.svg";
import userCircleIcon from "../../assets/icons/userCircle.svg";
import shoppingCartIcon from "../../assets/icons/shoppingCart.svg";
import heartIcon from "../../assets/icons/heart.svg";
import crownSimpleIcon from "../../assets/icons/crownSimple.svg"

const Header = () => {
  return (
    <header className="header">
      <ul>
        <li>
          <img src={shieldCheckIcon} alt="Ícone segurança" />
          <p>Compra <span>100% segura</span></p>
        </li>
        <li>
          <img src={truckIcon} alt="Ícone de caminhão de entrega" />
          <p><span>Frete grátis</span> acima de R$ 200
          </p>
        </li>
        <li>
          <img src={creditCardIcon} alt="Ícone de cartão de crédito" />
          <p>
            <span>Parcele</span> suas compras
          </p>
        </li>
      </ul>

      <div className="header-main">
        <img src={logo} alt="logo do site: econverse" />
        <SearchBar />

        <ul className="header-icons">
          <li>
            <img src={inboxIcon} alt="Ícone de caixa de entrada" />
          </li>
          <li>
            <img src={heartIcon} alt="Ícone de coração" />
          </li>
          <li>
            <img src={userCircleIcon} alt="Ícone de usuário" />
          </li>
          <li>
            <img src={shoppingCartIcon} alt="Ícone de carrinho de compras" />
          </li>
        </ul>
      </div>

      <nav>
        <ul className="categories-nav">
          <li>
            <a href="#">TODAS CATEGORIAS</a>
          </li>
          <li>
            <a href="#">SUPERMERCADO</a>
          </li>
          <li>
            <a href="#">LIVROS</a>
          </li>
          <li>
            <a href="#">MODA</a>
          </li>
          <li>
            <a href="#">LANÇAMENTOS</a>
          </li>
          <li>
            <a href="#">
              <span>OFERTA DO DIA</span>
            </a>
          </li>
          <li>
            <img src={crownSimpleIcon} alt="Ícone de coroa" />
            <a href="#">ASSINATURA</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
