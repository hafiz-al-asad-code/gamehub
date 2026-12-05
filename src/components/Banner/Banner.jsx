import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

const Banner = ({ data }) => {
  return (
    <div className="my-[30px]">
      <Carousel
        autoPlay={true}
        infiniteLoop={true}
        interval={5000}
        transitionTime={1000}
        showThumbs={false}
        showStatus={false}
        swipeable={true}
        emulateTouch={true}
      >
        {data.slice(0, 5).map((game) => (
          <div key={game.id}>
            <img
              className="h-[500px] w-full object-cover"
              src={game.coverPhoto}
              alt=""
            />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Banner;
