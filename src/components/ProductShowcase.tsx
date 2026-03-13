import productsData from "../data/products.json";

type Product = {
  productName: string;
  descriptionShort: string;
  photo: string;
  price: number;
};

type ProductShowcaseProps = {
  onProductClick: (product: Product) => void;
};

const ProductShowcase = ({ onProductClick }: ProductShowcaseProps) => {
  return (
    <div className="product-showcase">
      <ul>
        {productsData.products.map((product) => (
          <li
            key={product.productName}
            className="product-item"
            onClick={() => onProductClick(product)}
          >
            <img src={product.photo} alt={product.productName} />

            <p className="product-description">
              Lorem ipsum dolor sit amet,<br />
              consectetur adipiscing elit.
            </p>

            <div className="price">
              <span>R$ 30,90</span>
              <span>R$ 28,90</span>
            </div>

            <div className="product-benefits">
              <p className="installments">
                ou 2x de R$ 49,95 sem juros
              </p>
              <span className="shipping">Frete grátis</span>
            </div>

            <button>COMPRAR</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductShowcase;