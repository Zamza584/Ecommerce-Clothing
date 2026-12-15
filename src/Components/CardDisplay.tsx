import React from "react";
import { Link } from "react-router";

interface CardProps {
  id: string;
  title: string;
  image: string;
  price: number;
}

const CardDisplay: React.FC<CardProps> = ({ id, title, image, price }) => {
  return (
    <div className="border bg-amber-50">
      <Link to={`product/${id}`}>
        <h3>{title}</h3>
        <img src={image} alt={title} />
        <p>{price}</p>
      </Link>
    </div>
  );
};

export default CardDisplay;
