import "./brand-section.scss";
import logo from "../../assets/images/logo.svg";

const brands = [
    { id: 1, name: "Econverse" },
    { id: 2, name: "Econverse" },
    { id: 3, name: "Econverse" },
    { id: 4, name: "Econverse" },
    { id: 5, name: "Econverse" },
];

const BrandSection = () => {
    return (
        <section className="brand-section">
            <h2 className="brand-section-title">Navegue por marcas</h2>
            <ul className="brand-section-list">
                {brands.map((brand) => (
                    <li key={brand.id} className="brand-section-list__item">
                        <img className="brand-section-list__logo" src={logo} alt={brand.name} />
                    </li>
                ))}
            </ul>
        </section>
    )
};

export default BrandSection;