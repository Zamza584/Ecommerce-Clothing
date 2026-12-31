import React from "react";
import { Link } from "react-router";

interface CardProps {
  id: number;
  title: string;
  image: string;
  price: number;
}

const CardDisplay: React.FC<CardProps> = ({ id, title, image, price }) => {
  return (
    <div className="border p-4 bg-blue-950 h-90 min-w-80 flex-1">
      <Link to={`product/${id}`}>
        <h3 className="font-bold text-gray-100">{title}</h3>
        <img src={image} alt={title} />
        <p className="font-bold text-gray-100">{price}</p>
      </Link>
    </div>
  );
};

export default CardDisplay;
