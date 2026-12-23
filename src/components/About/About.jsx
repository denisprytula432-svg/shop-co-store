import veshkImg from "../../assets/veshk.jpg";

function About() {
  return (
    <section>
      <div className="hero">
        <div className="hero__content">
          <h1 className="page-title">Про нас</h1>
          <p className="hero__text">
            <strong>SHOP.CO</strong> — інтернет-магазин сучасного одягу,
            створений для тих, хто любить стиль, комфорт і якість.
          </p>
        </div>

        <img className="hero__img" src={veshkImg} alt="Одяг на вішаках" />
      </div>

      <div className="perks">
        <div>🚚 Швидка доставка</div>
        <div>🛡️ Перевірена якість</div>
        <div>🎧 Підтримка клієнтів</div>
      </div>
    </section>
  );
}

export default About;