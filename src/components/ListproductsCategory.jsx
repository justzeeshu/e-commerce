import productCategories from "../data/product-categories";
import ProductCategory from "./ProductCategory";
const ListproductsCategory = () => {
  // const productCategories2 = await fetch(
  //   "https://69176a93a7a34288a280aeb0.mockapi.io/product-categories/productcategories"
  // );
  //    const finalPc= await productCategories2.json();
  return (
    <>
      <section class="categories">
        <h1>Shop by Category</h1>
        <div class="categories-grid">
          {productCategories.map((pc,index) => (
            <ProductCategory key={index} Pdetails={pc} />
            
          ))}
        </div>
      </section>
    </>
  );

}
export default ListproductsCategory;