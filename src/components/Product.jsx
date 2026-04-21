import "./Product.scss";

function Product() {
  return (
    <div className="product-card">
      <div className="product-card__image">
        <img
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
          alt="mountain"
        />
      </div>

      <div className="product-card__content">
        <div className="product-card__top">
          <h3>Deep Blue Nights</h3>
          <span className="price">$2,999</span>
        </div>

        <p className="desc">
          For those who crave peace louder than the city. This view isn’t just scenery, it’s a whole reset.
        </p>

        <div className="tags">
          <span>Top Pick</span>
          <span>Only 9 vibes left</span>
        </div>

        <button className="btn">Add to Cart</button>
      </div>
    </div>
  );
}

export default Product;