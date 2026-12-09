import React from "react";

const UpdateProfile = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-2.5 lg:px-0">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold text-center">
            Update Your Profile
          </h1>
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input type="text" className="input" placeholder="Your Name" />
            <label className="label">Photo URL</label>
            <input type="text" className="input" placeholder="Photo URL" />

            <button className="btn btn-neutral mt-4">Update</button>
          </fieldset>
        </div>
      </div>
    </div>
  );
};

export default UpdateProfile;
