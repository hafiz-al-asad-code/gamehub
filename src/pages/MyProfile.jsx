import React from "react";
import { Link } from "react-router";

const MyProfile = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-2.5 lg:px-0">
      <div className="card bg-base-100 w-96 shadow-md h-fit">
        <figure>
          <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">Hafiz Al Asad Bhuiyan</h2>
          <div className="card-actions justify-end mt-4">
            <Link to="/updateProfile">
              <button className="btn btn-primary">Update Profile</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
