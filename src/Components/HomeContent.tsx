import axios from "axios";
import { useEffect, useState } from "react";
import type { Product } from "./FilterContext";
import CardDisplay from "./CardDisplay";

const HomeContent = () => {
  const [womandDresses, setWomanDresses] = useState<Product[]>([]);

  useEffect(() => {
    try {
      axios
        .get("https://dummyjson.com/products/category/womens-dresses")
        .then((response) => setWomanDresses(response.data.products));
    } catch (error) {
      throw new Error("unable to access api products.");
    }
  }, []);

  return (
    <div>
      <section>
        <div className="w-full h-screen bg-gray-500 text-2xl text-white flex justify-center items-center">
          Image Container
        </div>
        <div className="absolute left-5 bottom-15 text-5xl text-green-300">
          50% off this summer sales
        </div>
      </section>
      <section className="w-full h-120">
        <h1 className="ml-4 mt-4 text-2xl font-bold">Woman Clothing</h1>

        <div className="w-full flex flex-wrap flex-1 mt-3">
          {womandDresses.map((product, index) => (
            <CardDisplay
              id={product.id}
              image={product.thumbnail}
              price={product.price}
              title={product.title}
              key={index}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeContent;
