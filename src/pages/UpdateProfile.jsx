import React, { use } from "react";
import AuthContext from "../contexts/AuthContext";
import { useNavigate } from "react-router";

const UpdateProfile = () => {
  const { updateUser } = use(AuthContext);
  const navigate = useNavigate();

  const handleUpdate = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const photoURL = e.target.photoURL.value;
    console.log(name, photoURL);

    const userDetails = {
      displayName: name,
      photoURL: photoURL,
    };

    updateUser(userDetails)
      .then(() => {
        console.log("profile updated");
        navigate("/myProfile");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-2.5 lg:px-0">
      <title>Update Profile - GameHub</title>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold text-center">
            Update Your Profile
          </h1>
          <form onSubmit={handleUpdate}>
            <fieldset className="fieldset">
              <label className="label">Name</label>
              <input
                name="name"
                type="text"
                className="input"
                placeholder="Your Name"
                required
              />
              <label className="label">Photo URL</label>
              <input
                name="photoURL"
                type="text"
                className="input"
                placeholder="Photo URL"
                required
              />

              <button className="btn btn-neutral mt-4">Update</button>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateProfile;
