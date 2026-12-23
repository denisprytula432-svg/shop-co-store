import { useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import clothes from "../../data";

const sizes = ["all", "S", "M", "L", "XL"];

function Products({ onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [selectedSize, setSelectedSize] = useState("all");
  const [search, setSearch] = useState("");

  const categories = [...new Set(clothes.map((clothing) => clothing.category))];

  const filteredCategory = clothes.filter(function (clothing) {
    if (selectedCategory === "all") {
      return true;
    } else {
      return clothing.category === selectedCategory;
    }
  });

  const filteredPrice = filteredCategory.filter(function (clothing) {
    if (selectedPrice === "all") {
      return true;
    } else if (selectedPrice === "under500") {
      return clothing.price < 500;
    } else if (selectedPrice === "500to1000") {
      return clothing.price >= 500 && clothing.price <= 1000;
    } else if (selectedPrice === "over1000") {
      return clothing.price > 1000;
    }
    return true;
  });

  const filteredSize = filteredPrice.filter((clothing) => {
    if (selectedSize === "all") {
      return true;
    }
    return clothing.sizes && clothing.sizes.includes(selectedSize);
  });

  const finalClothes = filteredSize.filter((clothing) =>
    clothing.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <h1 className="page-title">Товари</h1>

      <input
        type="text"
        placeholder="Пошук одягу..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="cats">
        <button
          type="button"
          className={selectedCategory === "all" ? "cat-btn active" : "cat-btn"}
          onClick={() => setSelectedCategory("all")}
        >
          Всі
        </button>

        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              selectedCategory === category ? "cat-btn active" : "cat-btn"
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="cats">
        <button
          type="button"
          className={selectedPrice === "all" ? "cat-btn active" : "cat-btn"}
          onClick={() => setSelectedPrice("all")}
        >
          Всі
        </button>

        <button
          type="button"
          className={selectedPrice === "under500" ? "cat-btn active" : "cat-btn"}
          onClick={() => setSelectedPrice("under500")}
        >
          До 500 грн
        </button>

        <button
          type="button"
          className={
            selectedPrice === "500to1000" ? "cat-btn active" : "cat-btn"
          }
          onClick={() => setSelectedPrice("500to1000")}
        >
          500–1000 грн
        </button>

        <button
          type="button"
          className={selectedPrice === "over1000" ? "cat-btn active" : "cat-btn"}
          onClick={() => setSelectedPrice("over1000")}
        >
          Більше 1000 грн
        </button>
      </div>

      <div className="cats">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            className={selectedSize === size ? "cat-btn active" : "cat-btn"}
            onClick={() => setSelectedSize(size)}
          >
            {size === "all" ? "Всі" : size}
          </button>
        ))}
      </div>

<div className="products-grid">
        {finalClothes.map((clothing) => (
          <ProductCard
            key={clothing.id}
            id={clothing.id}
            img={clothing.image}
            title={clothing.title}
            price={clothing.price}
            sizes={clothing.sizes}
            color={clothing.characteristics?.color || ""}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

export default Products;