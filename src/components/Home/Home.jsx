import { Link } from "react-router-dom";
import doubleImg from "../../assets/Double.jpg";

function Home() {
  return (
    <section>
      <div className="hero">
        <div>
          <h1 className="hero__title">
            Стильний одяг
            <br />
            на кожен день
          </h1>
          <p className="hero__text">
            Сучасні колекції для тих, хто цінує комфорт і стиль.
          </p>
          <Link to="/products" className="btn">
            Перейти до товарів →
          </Link>
        </div>

        <img className="hero__img" src={doubleImg} alt="Колекція одягу" />
      </div>

      <div className="brands">
        <span>NIKE</span>
        <span>ADIDAS</span>
        <span>PUMA</span>
        <span>ZARA</span>
        <span>H&amp;M</span>
      </div>
    </section>
  );
}

export default Home;