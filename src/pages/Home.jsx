// import Product from "../components/Product";
import "../pages/home.scss";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

 const Home = () => {
  const { products ,loading } = useContext(AppContext);

 if(loading){
  return  <main>
    <h1>Loading...</h1>
  </main>
 }

  return (
    <div className="product-list">
      {products.map((data) => (
        <div key={data.id}>
          <h3>{data.title}</h3>
          <p>{data.price}</p>
        </div>
      ))}
    </div>
  );
};

 

export default Home;
