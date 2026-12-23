import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import clothes from "../../data";
import "./ProductDetails.css";

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const product = clothes.find((item) => item.id === Number(id));

  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || null
  );

  useEffect(() => {
    if (product?.sizes?.length) {
      setSelectedSize(product.sizes[0]);
    }
  }, [id, product]);

  if (!product) {
    return (
      <section className="product-details-page">
        <Link to="/products" className="product-details__back">
          ← До товарів
        </Link>
        <h2>Товар не знайдено</h2>
      </section>
    );
  }

  const {
    title,
    category,
    price,
    image,
    sizes = [],
    description,
    characteristics = {},
  } = product;

  const characteristicRows = [
    { label: "Матеріал", value: characteristics.material },
    { label: "Колір", value: characteristics.color },
    { label: "Сезон", value: characteristics.season },
    { label: "Стиль", value: characteristics.style },
    { label: "Країна", value: characteristics.country },
  ].filter((row) => row.value);

  return (
    <section className="product-details-page">
      <Link to="/products" className="product-details__back">
        ← До товарів
      </Link>

      <div className="product-details">
        <div className="product-details__gallery">
          <img src={image} alt={title} className="product-details__img" />
        </div>

        <div className="product-details__info">
          <h1 className="product-details__title">{title}</h1>

          {category && (
            <span className="product-details__category">{category}</span>
          )}

          <div className="product-details__price">{price} грн</div>

          {description && (
            <p className="product-details__description">{description}</p>
          )}

          {sizes.length > 0 && (
            <div className="product-details__sizes">
              <span className="product-details__sizes-label">Розмір:</span>
              <div className="product-details__sizes-list">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={
                      selectedSize === size
                        ? "size-pill active"
                        : "size-pill"
                    }
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            className="product-details__add-btn"
            onClick={() => onAddToCart && onAddToCart(product, selectedSize)}
          >
            Додати до кошика
          </button>

          {characteristicRows.length > 0 && (
            <div className="product-details__specs">
              <h2 className="product-details__specs-title">Характеристики</h2>
              <dl className="specs-table">
                {characteristicRows.map((row) => (
                  <div key={row.label} className="specs-table__row">
                    <dt className="specs-table__label">{row.label}</dt>
                    <dd className="specs-table__value">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;