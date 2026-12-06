import React from "react";
import PopularGamesCard from "../PopularGamesCard/PopularGamesCard";

const PopularGames = ({ data }) => {
  return (
    <div className="max-w-[1440px] mx-auto mb-[50px] px-[10px] lg:px-0">
      <h1 className="text-2xl font-bold mb-[30px]">Popular Games</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.slice(0, 6).map((game) => (
          <PopularGamesCard key={game.id} game={game}></PopularGamesCard>
        ))}
      </div>
    </div>
  );
};

export default PopularGames;
