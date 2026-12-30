import axios from "axios";
import { useEffect, useState } from "react";
import CardDisplay from "./CardDisplay";
import { useFilter } from "./FilterContext";

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

const categories: string[] = [
  "mens-shirts",
  "mens-shoes",
  "womens-dresses",
  "womens-jewellery",
  "womens-shoes",
];

const MainContent = () => {
  const [productList, setProductList] = useState<Product[]>([]);
  const [category, setCategory] = useState<string[]>([]);

  const { maxPrice } = useFilter();

  useEffect(() => {
    const products: any[] = [];
    try {
      const fetchProduct = async () => {
        await Promise.all(
          categories.map(async (category) => {
            const response = await axios.get(
              `https://dummyjson.com/products/category/${category}`,
            );

            products.push(response.data.products);
            setProductList(products.flat().reverse());
          }),
        );
      };

      fetchProduct();
    } catch {
      console.error("error fetching data");
    }
  }, []);

  const filteredProducts = () => {
    if (!maxPrice) {
      productList.forEach((product) => {
        if (product.price <= maxPrice!) {
          productList.push(product);
        }
      });
      setProductList(productList);
    }
  };
  filteredProducts();

  return (
    <div className="w-full flex flex-wrap flex-1">
      {productList.map((product, index) => (
        <CardDisplay
          key={index}
          title={product.title}
          id={product.id}
          image={product.thumbnail}
          price={product.price}
        />
      ))}
    </div>
  );
};

export default MainContent;
