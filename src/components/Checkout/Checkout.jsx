import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import clothes from "../../data";

const EMAILJS_SERVICE_ID = "service_4rdzlr5";
const EMAILJS_TEMPLATE_ID = "template_elcnq4h";
const EMAILJS_PUBLIC_KEY = "Qs7DMqv10t700dZnb";
const NOVA_POSHTA_API_KEY = "5543d3f63a80cde63ab5f229ba09dbda";

const PROMO_CODES = {
  NEW20: 0.2,
};

function parsePrice(price) {
  const num = Number(
    String(price ?? 0)
      .replace(/\s+/g, "")
      .replace(/[^\d.]/g, "")
  );
  return Number.isNaN(num) ? 0 : num;
}

function Checkout({ cart = [], onClearCart }) {
  const navigate = useNavigate();

  const [city, setCity] = useState("");
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);

  const [warehouses, setWarehouses] = useState([]);

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoMessage, setPromoMessage] = useState("");

  const [customer, setCustomer] = useState({
    fullName: "",
    phone: "",
    email: "",
    branch: "",
  });
  const [deliveryMethod, setDeliveryMethod] = useState("Нова пошта");
  const [paymentMethod, setPaymentMethod] = useState("Оплата карткою онлайн");
  const [isSending, setIsSending] = useState(false);

  async function searchCities(value) {
    try {
      const response = await fetch("https://api.novaposhta.ua/v2.0/json/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          apiKey: NOVA_POSHTA_API_KEY,
          modelName: "Address",
          calledMethod: "searchSettlements",
          methodProperties: {
            CityName: value,
            Limit: "10",
            Page: "1",
          },
        }),
      });

      const result = await response.json();
      if (result.success) {
        setCities(result.data[0]?.Addresses || []);
      } else {
        console.log(result.errors);
        setCities([]);
      }
    } catch (error) {
      console.log("Помилка:", error);
    }
  }

  async function loadWarehouses(cityItem) {
    if (!cityItem) {
      setWarehouses([]);
      return;
    }

    try {
      const response = await fetch("https://api.novaposhta.ua/v2.0/json/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          apiKey: NOVA_POSHTA_API_KEY,
          modelName: "AddressGeneral",
          calledMethod: "getWarehouses",
          methodProperties: {
            CityRef: cityItem.DeliveryCity || cityItem.Ref,
            Limit: "500",
            Page: "1",
          },
        }),
      });

      const result = await response.json();
      setWarehouses(result.success ? result.data || [] : []);
    } catch (error) {
      console.log("Помилка відділень:", error);
      setWarehouses([]);
    }
  }

  useEffect(() => {
    if (city.length < 2) {
      setCities([]);
      return;
    }

    const timer = setTimeout(() => {
      searchCities(city);
    }, 500);

    return () => clearTimeout(timer);
  }, [city]);

  const orderItems = cart
    .map((cartItem) => {
      const dataItem = clothes.find((c) => c.id === cartItem.id);
      const title = cartItem.title || dataItem?.title || "Товар";
      const image = cartItem.img || cartItem.image || dataItem?.image || "";
      const price = cartItem.price ?? dataItem?.price ?? 0;
      const color = cartItem.color || dataItem?.characteristics?.color || "";

      return {
        ...cartItem,
        title,
        image,
        color,
        unitPrice: parsePrice(price),
      };
    })
    .filter((item) => item.qty > 0);

  const itemsTotal = orderItems.reduce(
    (sum, item) => sum + item.unitPrice * item.qty,
    0
  );
  const discountRate = appliedPromo ? PROMO_CODES[appliedPromo] || 0 : 0;
  const discountAmount = Math.round(itemsTotal * discountRate);
  const discountedItemsTotal = Math.max(0, itemsTotal - discountAmount);
  const deliveryCost = orderItems.length > 0 ? 70 : 0;
  const grandTotal = discountedItemsTotal + deliveryCost;

  function handleApplyPromo() {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setAppliedPromo(null);
      setPromoMessage("Введіть промокод.");
      return;
    }

    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoInput(code);
      setPromoMessage(`Промокод ${code} застосовано (-${PROMO_CODES[code] * 100}%).`);
    } else {
      setAppliedPromo(null);
      setPromoMessage("Невірний промокод.");
    }
  }

  function handleRemovePromo() {
    setAppliedPromo(null);
    setPromoInput("");
    setPromoMessage("");
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (orderItems.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Кошик порожній",
        text: "Додайте товари перед оформленням замовлення.",
      });
      return;
    }

    if (
      !customer.fullName.trim() ||
      !customer.phone.trim() ||
      !customer.email.trim() ||
      !city.trim() ||
      !customer.branch.trim()
    ) {
      Swal.fire({
        icon: "error",
        title: "Заповніть обов'язкові поля",
        text: "Вкажіть прізвище та ім'я, телефон, email, місто та № відділення.",
      });
      return;
    }

    const orderId = Math.floor(1000 + Math.random() * 9000);
    const itemsListText = orderItems
      .map((item) => {
        const extra = [
          item.size ? `розмір: ${item.size}` : "",
          item.color ? `колір: ${item.color}` : "",
        ]
          .filter(Boolean)
          .join(", ");
        const details = extra ? ` (${extra})` : "";
        return `${item.title}${details} — ${item.qty} шт. — ${item.unitPrice * item.qty} грн`;
      })
      .join("\n");

    const templateParams = {
      order_id: orderId,
      customer_name: customer.fullName.trim(),
      customer_phone: customer.phone.trim(),
      customer_email: customer.email.trim(),
      delivery_method: deliveryMethod,
      city: city.trim(),
      branch: customer.branch.trim(),
      payment_method: paymentMethod,
      items_list: itemsListText,
      items_total: `${itemsTotal} грн`,
      promo_code: appliedPromo || "немає",
      discount_amount: `${discountAmount} грн`,
      delivery_cost: `${deliveryCost} грн`,
      total_price: `${grandTotal} грн`,
    };

    try {
      setIsSending(true);

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      await Swal.fire({
        icon: "success",
        title: "Замовлення оформлено!",
        html: `
          <p>Дякуємо за покупку! Замовлення надіслано на пошту магазину.</p>
          <p><strong>№ ${orderId}</strong></p>
          ${appliedPromo ? `<p><strong>Промокод:</strong> ${appliedPromo} (-${discountAmount} грн)</p>` : ""}
          <p><strong>Сума до сплати:</strong> ${grandTotal} грн</p>
        `,
        confirmButtonText: "Добре",
      });

      if (onClearCart) {
        onClearCart();
      }

      navigate("/");
    } catch (error) {
      console.error("EmailJS error:", error);
      Swal.fire({
        icon: "error",
        title: "Помилка надсилання",
        text: "Не вдалося надіслати замовлення на пошту. Перевірте налаштування EmailJS і спробуйте ще раз.",
      });
    } finally {
      setIsSending(false);
    }
  }

  if (orderItems.length === 0) {
    return (
      <section className="checkout-page">
        <h1 className="page-title">Оформлення замовлення</h1>
        <div className="empty">
          <h2>Немає товарів для оформлення</h2>
          <p>Кошик порожній. Перейдіть до каталогу, щоб обрати товари.</p>
          <Link to="/products" className="btn" style={{ marginTop: "16px" }}>
            Перейти до товарів →
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <h1 className="page-title">Оформлення замовлення</h1>

      <form className="checkout-layout" onSubmit={handleSubmit}>
        <div className="checkout-main">
          {/* 1. Товари в замовленні */}
          <div className="checkout-block">
            <h2>1. Товари в замовленні</h2>
            <div className="checkout-items">
              {orderItems.map((item) => (
                <div
                  key={`${item.id}-${item.size || "default"}-${item.color || ""}`}
                  className="checkout-item"
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="checkout-item__img"
                    />
                  )}
                  <div className="checkout-item__info">
                    <h3>{item.title}</h3>
                    {item.size && <p>Розмір: {item.size}</p>}
                    {item.color && <p>Колір: {item.color}</p>}
                    <p>Кількість: {item.qty}</p>
                  </div>
                  <div className="checkout-item__price">
                    {item.unitPrice * item.qty} грн
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Дані отримувача */}
          <div className="checkout-block">
            <h2>2. Дані отримувача</h2>
            <div className="checkout-fields">
              <label>
                Прізвище та ім'я
                <input
                  type="text"
                  name="fullName"
                  placeholder="Прізвище та ім'я"
                  value={customer.fullName}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Телефон
                <input
                  type="tel"
                  name="phone"
                  placeholder="+380 (__) ___ __ __"
                  value={customer.phone}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  value={customer.email}
                  onChange={handleChange}
                  required
                />
              </label>

              <div className="delivery">
                <h3>Місто доставки</h3>
                <input
                  type="text"
                  placeholder="Введіть назву міста"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    setSelectedCity(null);
                    setWarehouses([]);
                    setCustomer((prev) => ({ ...prev, branch: "" }));
                  }}
                  required
                />
                <div className="cities-list">
                  {cities.map((item) => (
                    <div
                      key={item.Ref}
                      onClick={() => {
                        setSelectedCity(item);
                        setCity(item.Present);
                        setCities([]);
                        setCustomer((prev) => ({ ...prev, branch: "" }));
                        loadWarehouses(item);
                      }}
                    >
                      {item.Present}
                    </div>
                  ))}
                </div>
              </div>

              <label>
                № Відділення
                <input
                  type="text"
                  name="branch"
                  list="warehouses-list"
                  placeholder="Введіть номер або оберіть зі списку"
                  value={customer.branch}
                  onChange={handleChange}
                  required
                />
                {deliveryMethod === "Нова пошта" && warehouses.length > 0 && (
                  <datalist id="warehouses-list">
                    {warehouses.map((wh) => (
                      <option key={wh.Ref} value={wh.Description} />
                    ))}
                  </datalist>
                )}
              </label>
            </div>
          </div>

          {/* 3. Доставка та оплата */}
          <div className="checkout-block">
            <h2>3. Доставка та оплата</h2>

            <div className="checkout-options-grid">
              <div>
                <h3>Спосіб доставки</h3>
                <label className="radio-row">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="Нова пошта"
                    checked={deliveryMethod === "Нова пошта"}
                    onChange={(e) => setDeliveryMethod(e.target.value)}
                  />
                  <span>Нова пошта</span>
                </label>

                <label className="radio-row">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="Укрпошта"
                    checked={deliveryMethod === "Укрпошта"}
                    onChange={(e) => setDeliveryMethod(e.target.value)}
                  />
                  <span>Укрпошта</span>
                </label>
              </div>

              <div>
                <h3>Спосіб оплати</h3>
                <label className="radio-row">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Оплата карткою онлайн"
                    checked={paymentMethod === "Оплата карткою онлайн"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Оплата карткою онлайн</span>
                </label>

                <label className="radio-row">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Оплата при отриманні"
                    checked={paymentMethod === "Оплата при отриманні"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Оплата при отриманні</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Підсумок замовлення */}
        <aside className="checkout-summary">
          <h2>4. Підсумок замовлення</h2>

          <div className="summary-row">
            <span>
              Товари ({orderItems.reduce((s, i) => s + i.qty, 0)})
            </span>
            <span>{itemsTotal} грн</span>
          </div>

          <div className="promo-box" style={{ margin: "12px 0" }}>
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                type="text"
                placeholder="Промокод (напр. NEW20)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                style={{ flex: 1, padding: "8px 10px" }}
              />
              <button
                type="button"
                className="btn"
                onClick={handleApplyPromo}
                style={{ padding: "8px 12px" }}
              >
                Застосувати
              </button>
              {appliedPromo && (
                <button
                  type="button"
                  className="btn"
                  onClick={handleRemovePromo}
                  style={{ padding: "8px 10px" }}
                >
                  ×
                </button>
              )}
            </div>
            {promoMessage && (
              <small style={{ display: "block", marginTop: "6px" }}>
                {promoMessage}
              </small>
            )}
          </div>

          {discountAmount > 0 && (
            <div className="summary-row">
              <span>Знижка ({appliedPromo})</span>
              <span>-{discountAmount} грн</span>
            </div>
          )}

          <div className="summary-row">
            <span>Доставка ({deliveryMethod})</span>
            <span>{deliveryCost} грн</span>
          </div>

          <div className="summary-row summary-total">
            <strong>До сплати</strong>
            <strong>{grandTotal} грн</strong>
          </div>

          <button
            type="submit"
            className="btn checkout-submit-btn"
            disabled={isSending}
          >
            {isSending ? "Надсилання..." : "Підтвердити замовлення →"}
          </button>
        </aside>
      </form>
    </section>
  );
}

export default Checkout;