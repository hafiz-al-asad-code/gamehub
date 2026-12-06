import React from "react";
import Banner from "../components/Banner/Banner";
import { useLoaderData } from "react-router";
import PopularGames from "../components/PopularGames/PopularGames";
import Newsletter from "../components/Newletter/Newsletter";

const Home = () => {
  const data = useLoaderData();
  console.log(data);
  return (
    <div>
      <Banner data={data}></Banner>
      <PopularGames data={data}></PopularGames>
      <Newsletter></Newsletter>
    </div>
  );
};

export default Home;
