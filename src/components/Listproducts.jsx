import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

const Listproducts = () => {
  const [query, setQuery] = useState("");
  const [productList, setProductsList] = useState([]);
  const [originalList, setOriginalList] = useState([]); // Keep original data

  const fetchProduct = async () => {
    const response = await fetch(
      "https://69176a93a7a34288a280aeb0.mockapi.io/products/products"
    );
    const products = await response.json();
    setProductsList(products);
    setOriginalList(products); // store original data
  };

  // useEffect(() => {
  //   fetchProduct();
  // }, []);

  function Handlefilterbtn() {
    const filtered = originalList.filter((product) => product.rating > 4);
    setProductsList(filtered);
  }

  // function Handlesearchtext() {
  //   const filtered = originalList.filter((item) =>
  //     item.name.toLowerCase().includes(query.toLowerCase())
  //   );
  //   setProductsList(filtered);
  // }

  useEffect(() => {
    if (query === "") {
      fetchProduct(); // Reload full list when input is cleared
      return;
    }
    const filtered = originalList.filter((item) =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );

    setProductsList(filtered);
    
  },[query,originalList])

  return (
    <>
      <section className="products">
        <h1>Trending Products</h1>

        <input
          id="filter-s"
          value={query}
          type="search"
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for products..."
        />

        {/* <button onClick={Handlesearchtext} className="Search-filter">
          Search
        </button> */}

        <button onClick={Handlefilterbtn} className="filter-btn">
          Top Rated Product
        </button>

        <div className="products-grid">
          {productList.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
};

export default Listproducts;
