import "./categories.scss";
import tecnologiaIcon from "../../assets/icons/tecnologia.svg";
import supermercadoIcon from "../../assets/icons/supermercados.svg";
import bebidasIcon from "../../assets/icons/whiskey.svg";
import ferramentasIcon from "../../assets/icons/ferramentas.svg";
import saudeIcon from "../../assets/icons/cuidados-de-saude.svg";
import esporteIcon from "../../assets/icons/corrida.svg";
import modaIcon from "../../assets/icons/moda.svg";

const Categories = () => {
    return (
        <ul className="categories">
            <li className="selected">
                <img src={tecnologiaIcon} alt="Ícone de Tecnologia" />
                <a href="#">Tecnologia</a>
            </li>
            <li>
                <img src={supermercadoIcon} alt="Ícone de Supermercado" />
                <a href="#">Supermercado</a>
            </li>
            <li>
                <img src={bebidasIcon} alt="Ícone de Bebidas" />
                <a href="#">Bebidas</a>
            </li>
            <li>
                <img src={ferramentasIcon} alt="Ícone de Ferramentas" />
                <a href="#">Ferramentas </a>
            </li>
            <li>
                <img src={saudeIcon} alt="Ícone de Saúde" />
                <a href="#">Saúde</a>
            </li>
            <li>
                <img src={esporteIcon} alt="Ícone de Esporte" />
                <a href="#">Esporte e Fitness</a>
            </li>
            <li>
                <img src={modaIcon} alt="Ícone de Moda" />
                <a href="#">Moda</a>
            </li>
        </ul>
    )
}

export default Categories;