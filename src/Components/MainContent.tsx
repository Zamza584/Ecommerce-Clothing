import axios from "axios";
import { useEffect, useState } from "react";
import { useFilter } from "./FilterContext";
import type { Product } from "./FilterContext";
import Sidebar from "./Sidebar";
import CardDisplay from "./CardDisplay";

const categories: string[] = [
  "mens-shirts",
  "mens-shoes",
  "womens-dresses",
  "womens-jewellery",
  "womens-shoes",
];

const MainContent = () => {
  const [productList, setProductList] = useState<Product[]>([]);
  // const [category, setCategory] = useState<string[]>([]);

  const {
    maxPrice,
    minPrice,
    searchQuery,
    selectedCategory,
    keyword,
    setKeyword,
  } = useFilter();

  useEffect(() => {
    try {
      let url = "";

      const fetchProductKeyword = async () => {
        url = `https://dummyjson.com/products/search?q=${keyword}`;
        const response = await axios.get(url);
        setProductList(response.data.products);
      };

      const fetchProduct = async () => {
        const responses = await Promise.all(
          categories.map((category) => {
            return axios.get(
              `https://dummyjson.com/products/category/${category}`,
            );
          }),
        );

        setProductList(responses.flatMap((response) => response.data.products));
      };

      if (keyword) {
        fetchProductKeyword();
      } else {
        fetchProduct();
      }
    } catch {
      console.error("error fetching data");
    }
  }, [keyword, selectedCategory]);

  const getFilteredProducts = (): any => {
    let filteredProducts = productList;

    if (searchQuery) {
      filteredProducts = filteredProducts.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    if (maxPrice != undefined) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price <= maxPrice,
      );
    }

    if (minPrice != undefined) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price >= minPrice,
      );
    }

    if (selectedCategory) {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === selectedCategory,
      );
    }

    return filteredProducts;
  };

  const filteredProducts = getFilteredProducts();

  if (!filteredProducts) {
    return <div className="text-2xl text-blue-500">...Loading page</div>;
  }

  return (
    <div className="h-screen flex flex-row">
      <Sidebar />

      <div className="w-full flex flex-wrap flex-1">
        {filteredProducts.map((product: any, index: any) => (
          <CardDisplay
            key={index}
            title={product.title}
            id={product.id}
            image={product.thumbnail}
            price={product.price}
          />
        ))}
      </div>
    </div>
  );
};

export default MainContent;
