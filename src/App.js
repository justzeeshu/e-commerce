import Header from "./components/Header";
import Herosection from "./components/Herosection";
import Listproducts from "./components/Listproducts";
import ListproductsCategory from "./components/ListproductsCategory";
function App() {
  return (
    <>
      {/* <div>App</div> */}
      <Header />
      <Herosection />
      <ListproductsCategory />
      <Listproducts/>
    </>
  );
}
export default App;
