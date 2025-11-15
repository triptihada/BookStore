import React from "react";
import { Link } from "react-router-dom";

const BookCard = ({ data }) => {
  console.log(data);
  return (
    <Link to={`/book/${data.id}`}>
      <div className="bg-zinc-800 p-4 shadow-lg rounded-lg">
        <h2 className="text-white text-lg font-semibold">{data.title}</h2>
        <p className="text-gray-400">{data.author}</p>
      </div>
    </Link>
  );
};

export default BookCard;