import React from "react";
import { Link } from "react-router";

const PopularGamesCard = ({ game }) => {
  return (
    <Link to={`/gameDetails/${game.id}`}>
      <div className="card bg-base-100 shadow-xl">
        <figure>
          <img src={game.coverPhoto} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {game.title}
            <div className="badge badge-secondary">{game.ratings}</div>
          </h2>
          {/* <p>{game.description}</p> */}
          <div className="card-actions justify-end">
            <div className="badge badge-outline">{game.category}</div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PopularGamesCard;
