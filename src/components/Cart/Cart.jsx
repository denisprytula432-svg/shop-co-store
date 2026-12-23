import { Link } from "react-router-dom";

function Cart({ cart = [], onUpdateQty, onRemove, onClear }) {
  if (!cart.length) {
    return (
      <section>
        <h1 className="page-title">Кошик</h1>

        <div className="empty">
          <div className="empty__icon">🛒</div>
          <h2>Кошик поки що порожній</h2>
          <p>Перейдіть до каталогу, щоб обрати речі.</p>
          <Link to="/products" className="btn" style={{ marginTop: "16px" }}>
            Перейти до товарів →
          </Link>
        </div>
      </section>
    );
  }

  const totalPrice = cart.reduce((sum, item) => {
    const numericPrice = Number(String(item.price).replace(/\s+/g, ""));
    return sum + (Number.isNaN(numericPrice) ? 0 : numericPrice * item.qty);
  }, 0);

  return (
    <section>
      <h1 className="page-title">Кошик</h1>

      <div className="cart-list">
        {cart.map((item) => (
          <div
            key={`${item.id}-${item.size || "default"}`}
            className="cart-item"
          >
            {item.img && (
              <img src={item.img} alt={item.title} className="cart-item__img" />
            )}

            <div className="cart-item__info">
              <h3>{item.title}</h3>
              {item.size && <p>Розмір: {item.size}</p>}
              <p>Ціна: {item.price} ₴</p>

              <div className="cart-item__qty">
                {onUpdateQty && (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => onUpdateQty(item.id, item.size, -1)}
                  >
                    −
                  </button>
                )}
                <span>Кількість: {item.qty}</span>
                {onUpdateQty && (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => onUpdateQty(item.id, item.size, 1)}
                  >
                    +
                  </button>
                )}
              </div>
            </div>

            {onRemove && (
              <button
                type="button"
                className="btn"
                onClick={() => onRemove(item.id, item.size)}
              >
                Видалити
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <strong>Разом: {totalPrice} ₴</strong>
        <div className="cart-summary__actions">
          {onClear && (
            <button type="button" className="btn" onClick={onClear}>
              Очистити кошик
            </button>
          )}
          <Link to="/checkout" className="btn">
            Оформити замовлення →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Cart;