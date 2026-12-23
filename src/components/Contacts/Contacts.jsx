import paketImg from "../../assets/paket.jpg";

function Contacts() {
  return (
    <section>
      <div className="hero">
        <div className="hero__content">
          <h1 className="page-title">Контакти</h1>
          <p className="hero__text">
            Маєш запитання? Напиши нам — ми завжди на зв’язку!
          </p>

          <div className="contacts-list">
            <div>📞 +38 (099) 123-45-67</div>
            <div>✉️ shop.co@gmail.com</div>
            <div>📍 м. Київ, вул. Хрещатик, 10</div>
          </div>
        </div>

        <img className="hero__img" src={paketImg} alt="SHOP.CO" />
      </div>
    </section>
  );
}

export default Contacts;