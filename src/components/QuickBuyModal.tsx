import plusIcon from "../assets/icons/plus.svg";
import minusIcon from "../assets/icons/minus.svg";
import { useEffect } from "react";

type Product = {
    productName: string;
    descriptionShort: string;
    photo: string;
    price: number;
};

type QuickBuyModalProps = {
    product: Product;
    onClose: () => void;
};

const QuickBuyModal = ({ product, onClose }: QuickBuyModalProps) => {

    useEffect(() => {
        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = originalOverflow;
        };
    }, []);

    return (
        <div className="modal-overlay">
            <div className="modal">
                <button className="modal-close" onClick={onClose}>x</button>

                <img
                    className="product-img"
                    src={product.photo}
                    alt={product.productName}
                />

                <div className="product-details">
                    <h2>{product.productName}</h2>

                    <span className="product-pricing">
                        {new Intl.NumberFormat("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                        }).format(product.price)}
                    </span>

                    <p className="product-description">
                        Many desktop publishing packages and web page <br />
                        editors now many desktop publishing
                    </p>

                    <p className="details-link">
                        Veja mais detalhes do produto &gt;
                    </p>

                    <div className="modal-btns">
                        <div className="product-quantity">
                            <button>
                                <img src={minusIcon} alt="Remover unidade -" />
                            </button>

                            <span>01</span>

                            <button>
                                <img src={plusIcon} alt="Adicionar unidade +" />
                            </button>
                        </div>

                        <button className="buy-btn">COMPRAR</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickBuyModal;