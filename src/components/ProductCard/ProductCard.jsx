import { Link } from "react-router-dom";

function ProductCard({ id, img, title, price, onAddToCart }) {
  function handleAdd() {
    if (onAddToCart) {
      onAddToCart({ id, img, title, price });
    }
  }

  return (
    <div className="product-card">
      <Link to={`/product/${id}`} className="product-card__img-link">
        <div className="product-card__img-box">
          <img src={img} alt={title} className="product-card__img" />
        </div>
      </Link>

      <Link to={`/product/${id}`} className="product-card__title-link">
        <h3 className="product-card__title">{title}</h3>
      </Link>

      <div className="product-card__bottom">
        <span className="product-card__price">{price} ₴</span>
        <button
          type="button"
          className="product-card__cart-btn"
          title="Додати в кошик"
          onClick={handleAdd}
        >
          🛒
        </button>
      </div>
    </div>
  );
}

export default ProductCard;