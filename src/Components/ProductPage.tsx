import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  rating: number;
  returnPolicy: string;
  shippingInformation: string;
  images: string[];
}

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product>();

  useEffect(() => {
    try {
      axios
        .get(`https://dummyjson.com/products/${id}`)
        .then((response) => setProduct(response.data));
    } catch {
      throw new Error("unable to access products");
    }
  }, [id]);

  if (!product) {
    return <div className="text-2xl text-blue-500">...Loading page</div>;
  }

  console.log(product);

  return (
    <div className="flex flex-row items-center">
      <section className="h-screen flex-1">
        <div className="pl-20 pt-3">
          {product.images.map((imageURL, index) => (
            <img
              className="w-180"
              src={imageURL}
              alt={product.title.concat(" " + index.toString())}
            />
          ))}
        </div>
      </section>
      <section className="flex-1">
        <div className="pl-15">
          <h1 className="text-3xl font-bold mb-3">{product.title}</h1>
          <p className="mb-3 w-110">{product.description}</p>
          <ul>
            <li>Price: {product.price}</li>
            <li>Rating: {product.rating}</li>
            <li>{product.returnPolicy}</li>
            <li>Shipping: {product.shippingInformation}</li>
          </ul>
          <button className="mt-2 btn bg-blue-500 text-white hover:bg-blue-600 cursor-pointer">
            Add to Cart
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProductPage;
