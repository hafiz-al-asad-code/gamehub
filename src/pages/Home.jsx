import React from "react";
import Banner from "../components/Banner/Banner";
import { useLoaderData } from "react-router";
import PopularGames from "../components/PopularGames/PopularGames";
import Newsletter from "../components/Newletter/Newsletter";

const Home = () => {
  const data = useLoaderData();

  return (
    <div>
      <title>Home - GameHub</title>

      <Banner data={data}></Banner>
      <PopularGames data={data}></PopularGames>
      <Newsletter></Newsletter>
    </div>
  );
};

export default Home;
