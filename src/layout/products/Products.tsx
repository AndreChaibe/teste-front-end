import { useState } from "react";
import "./products.scss";
import ProductShowcase from "../../components/ProductShowcase";
import QuickBuyModal from "../../components/QuickBuyModal";

type Product = {
  productName: string;
  descriptionShort: string;
  photo: string;
  price: number;
};

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleOpenModal = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <section className="products">
      <div className="products-header">
        <div className="bar" />
        <h2>Produtos relacionados</h2>
        <div className="bar" />
      </div>

      <ul className="tags">
        <li className="selected"><a href="#">CELULAR</a></li>
        <li><a href="#">ACESSÓRIOS</a></li>
        <li><a href="#">TABLETS</a></li>
        <li><a href="#">NOTEBOOKS</a></li>
        <li><a href="#">TVS</a></li>
        <li><a href="#">VER TODOS</a></li>
      </ul>

      <ProductShowcase onProductClick={handleOpenModal} />

      {selectedProduct && (
        <QuickBuyModal
          product={selectedProduct}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
};

export default Products;