import React from "react";
import messageImage from "../../assets/messageImage.png";

const Newsletter = () => {
  return (
    <div className="px-2.5 lg:px-0">
      <div className="max-w-[1440px] mx-auto bg-[#F1F7FEB5] p-10 flex items-center rounded-[8px] mb-[50px] bg-linear-to-br from-blue-200 via-black to-blue-200 text-white shadow-2xl">
        <figure className="flex-1 hidden md:block">
          <img className="h-[300px] mx-auto" src={messageImage} alt="" />
        </figure>
        <div className="flex-1 space-y-4">
          <h2 className="font-bold text-4xl">Stay in the Game!</h2>
          <p className="text-white">
            Subscribe to our newsletter and get the latest gaming news, new
            releases, and updates.
          </p>
          <input
            className="border border-gray-500 rounded-[4px] w-full py-2.5 pl-2"
            type="email"
            name=""
            id=""
            placeholder="Your Email"
          />
          <button className="border block px-6 w-full rounded-[4px] py-2.5 bg-black font-bold cursor-pointer">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
