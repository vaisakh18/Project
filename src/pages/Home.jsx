import { useEffect, useState } from "react";
import axios from "axios";
import Card from "../components/card";
import './css/home.css'

export default function Home() {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    try {
      const res = await axios.get(
        "https://sample-e-1.onrender.com/product/getproducts"
      );
      setProducts(res.data);

      console.log(res.data);
      
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div >
      <h1>Welcome to home page</h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }} className="contain">
        {products.map((item, index) => (
          <Card
            name={item.name}    
            description={item.description}
            price={item.price}
            key = {item.id}
            image = {item.image}
          />
        ))}
      </div>
    </div>
  );
}