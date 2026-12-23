import { useState, useEffect, useRef } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { BrowserRouter, Routes, Route, NavLink, Link } from "react-router-dom";
import Home from "./components/Home/Home";
import Products from "./components/Products/Products";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import About from "./components/About/About";
import Contacts from "./components/Contacts/Contacts";
import Cart from "./components/Cart/Cart";
import Checkout from "./components/Checkout/Checkout";
import "./App.css";

function App() {
  const [showPromo, setShowPromo] = useState(true);
  const [loading, setLoading] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioRef = useRef(null);
  const timerRef = useRef(null);

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const audio = new Audio("/intro.mp3");
    audio.volume = 0.35;
    audioRef.current = audio;

    // Если трек закончится раньше таймера — закрываем заставку
    audio.onended = () => {
      clearTimeout(timerRef.current);
      setLoading(false);
    };

    // Базовый таймер: загрузка НЕ зависит от звука и автоплея
    timerRef.current = setTimeout(() => {
      setLoading(false);
    }, 2500);

    // Пробуем автоплей без блокировки входа
    audio
      .play()
      .then(() => {
        setSoundEnabled(true);
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          setLoading(false);
        }, 3000);
      })
      .catch(() => {
        setSoundEnabled(false);
      });

    return () => {
      clearTimeout(timerRef.current);
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  // Гасим звук сразу при закрытии заставки
  useEffect(() => {
    if (!loading && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [loading]);

  function handleEnterWithSound() {
    clearTimeout(timerRef.current);

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
    setSoundEnabled(true);

    timerRef.current = setTimeout(() => {
      setLoading(false);
    }, 3000);
  }

  function handleSkipPreloader() {
    clearTimeout(timerRef.current);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setLoading(false);
  }

  function addToCart(product, size = null) {
    if (!size) {
      toast.warning("Спочатку оберіть розмір!");
      return;
    }

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.id === product.id && item.size === size
      );

      if (existingIndex !== -1) {
        return prevCart.map((item, idx) =>
          idx === existingIndex ? { ...item, qty: item.qty + 1 } : item
        );
      }

      return [
        ...prevCart,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          img: product.img || product.image,
          color: product.color || product.characteristics?.color || "",
          size,
          qty: 1,
        },
      ];
    });

    toast.success(`Товар (${size}) додано до кошика!`);
  }

  function updateQty(id, size = null, delta = 1) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function removeFromCart(id, size = null) {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.id === id && item.size === size))
    );
  }

  function clearCart() {
    setCart([]);
  }

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <BrowserRouter>
      <div className="app">
        {loading && (
          <div className="preloader">
            <h1 className="preloader__logo">SHOP.CO</h1>
            <div className="preloader__loader"></div>
            <p className="preloader__text">Завантаження магазину...</p>
            <div className="preloader__actions">
              {!soundEnabled && (
                <button
                  type="button"
                  className="btn preloader__btn"
                  onClick={handleEnterWithSound}
                >
                  Увійти зі звуком 🔊
                </button>
              )}
              <button
                type="button"
                className="btn preloader__btn preloader__btn--ghost"
                onClick={handleSkipPreloader}
              >
                Пропустити
              </button>
            </div>
          </div>
        )}

        {showPromo && (
          <div className="promo-bar">
            <div className="container promo-bar__inner">
              <span>
                Знижка 20% на перше замовлення | Скористайся промокодом{" "}
                <strong>NEW20</strong>
              </span>
              <button
                type="button"
                className="promo-bar__close"
                onClick={() => setShowPromo(false)}
              >
                ✕
              </button>
            </div>
          </div>
        )}

        <header className="header">
          <div className="container header__inner">
            <Link to="/" className="logo">
              SHOP.CO
            </Link>

            <nav className="nav">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive ? "nav__link active" : "nav__link"
                }
              >
                Головна
              </NavLink>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  isActive ? "nav__link active" : "nav__link"
                }
              >
                Товари
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "nav__link active" : "nav__link"
                }
              >
                Про нас
              </NavLink>
              <NavLink
                to="/contacts"
                className={({ isActive }) =>
                  isActive ? "nav__link active" : "nav__link"
                }
              >
                Контакти
              </NavLink>
            </nav>

            <div className="header__right">
              <span className="search-img" title="Пошук">
                🔍
              </span>
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  isActive ? "cart-btn active" : "cart-btn"
                }
              >
                🛒 <span>{totalCount}</span>
              </NavLink>
            </div>
          </div>
        </header>

        <main className="container main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/products"
              element={<Products onAddToCart={addToCart} />}
            />
            <Route
              path="/product/:id"
              element={<ProductDetails onAddToCart={addToCart} />}
            />
            <Route path="/about" element={<About />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route
              path="/cart"
              element={
                <Cart
                  cart={cart}
                  onUpdateQty={updateQty}
                  onRemove={removeFromCart}
                  onClear={clearCart}
                />
              }
            />
            <Route
              path="/checkout"
              element={<Checkout cart={cart} onClearCart={clearCart} />}
            />
          </Routes>
        </main>

        <ToastContainer position="bottom-right" autoClose={2000} />
      </div>
    </BrowserRouter>
  );
}

export default App;
