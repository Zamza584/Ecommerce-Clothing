import axios from "axios";
import { useEffect, useState } from "react";
import CardDisplay from "./CardDisplay";

interface Product {
  id: string | undefined;
  productName: string;
  productImage: string;
  price: number;
}

const MainContent = () => {
  const [productList, setProductList] = useState<any[]>([]);

  useEffect(() => {
    axios
      .get(
        "https://apidojo-hm-hennes-mauritz-v1.p.rapidapi.com/products/v2/list?country=us&lang=en&page=1&pageSize=30",
        {
          params: {
            sort: "RELEVANCE",
            categoryId: "ladies_all",
            pageId: "ladies/shop-by-product/view-all",
          },
          headers: {
            "X-RapidAPI-Key": import.meta.env.VITE_XRapidAPIKey,
            "X-RapidAPI-Host": import.meta.env.VITE_XRapidAPIHost,
          },
        },
      )
      .then((response) => {
        console.log(response.data);
        const productList = response.data.plpList.productList;
        console.log(productList);
        setProductList(productList);
      });
  }, []);

  return (
    <div className="bg-blue-600 w-full flex ">
      {productList.map((product, index) => (
        <CardDisplay
          key={index}
          id={product.id}
          title={product.productName}
          image={product.productImage}
          price={product.prices[0].price}
        />
      ))}
    </div>
  );
};

export default MainContent;
