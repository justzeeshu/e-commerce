const ProductCard = (props) => {
    const product = props.product;

  return (
    <div class="product-card">
      <img src={product.image} alt="" />
      <h3>{product.name}</h3>
      <div class="product-info">
        <p>{product.price/100}</p>
        <p>{product.rating}</p>
        <button>Add to Cart</button>
      </div>
    </div>
  );
}
export default ProductCard