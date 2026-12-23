import React from "react";
import { useLoaderData, useParams } from "react-router";

const GameDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  console.log(id);

  const filteredGame = data.find((game) => game.id === id);
  console.log(filteredGame);

  return (
    <div className="max-w-[1440px] mx-auto my-[50px] space-y-[30px] px-2.5 lg:px-0">
      <title>Game Details - GameHub</title>
      <h2 className="text-4xl font-bold">{filteredGame.title}</h2>
      <img
        src={filteredGame.coverPhoto}
        className="mx-auto rounded-t-2xl"
        alt=""
      />

      <div className="border space-y-[15px] p-10 rounded-t-2xl">
        <h3 className="text-xl font-bold">
          Category: <span className="font-medium">{filteredGame.category}</span>
        </h3>
        <h3 className="text-xl font-bold">
          Ratings: <span className="font-medium">{filteredGame.ratings}</span>
        </h3>
        <h3 className="text-xl font-bold">
          Developer:{" "}
          <span className="font-medium">{filteredGame.developer}</span>
        </h3>
        <h3 className="text-xl font-bold">
          Download Link:{" "}
          <a
            href={filteredGame.downloadLink}
            target="_blank"
            className="font-medium hover:underline"
          >
            {filteredGame.downloadLink}
          </a>
        </h3>
      </div>
      <p className="text-xl font-medium border p-10 rounded-b-2xl">
        {filteredGame.description}
      </p>
    </div>
  );
};

export default GameDetails;
