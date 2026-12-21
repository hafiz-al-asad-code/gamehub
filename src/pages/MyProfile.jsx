import React, { use } from "react";
import { Link } from "react-router";
import AuthContext from "../contexts/AuthContext";

const MyProfile = () => {
  const { user } = use(AuthContext);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-2.5 lg:px-0">
      <div className="card bg-base-100 w-96 shadow-md h-fit pt-6">
        <figure>
          <img
            src={user.photoURL}
            className="w-[200px] h-[200px]"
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
