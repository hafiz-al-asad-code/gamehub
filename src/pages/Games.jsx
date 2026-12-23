import React from "react";
import { useLoaderData } from "react-router";
import PopularGamesCard from "../components/PopularGamesCard/PopularGamesCard";

const Games = () => {
  const data = useLoaderData();

  return (
    <div className="max-w-[1440px] mx-auto my-[50px] px-2.5 lg:px-0">
      <title>Games - GameHub</title>

      <h1 className="text-2xl font-bold mb-[30px]">Check All Our Games</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.map((game) => (
          <PopularGamesCard key={game.id} game={game}></PopularGamesCard>
        ))}
      </div>
    </div>
  );
};

export default Games;
