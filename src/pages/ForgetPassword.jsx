import React, { use } from "react";
import AuthContext from "../contexts/AuthContext";
import { useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";

const ForgetPassword = () => {
  const { forgetPasswordUser } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const emailFromLoginPage = location.state?.email || "";

  const handleForgetPassword = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    console.log(email);

    forgetPasswordUser(email)
      .then(() => {
        console.log("reset password");
        toast("Password reset email has been sent");
        window.open("https://mail.google.com", "_blank");
        navigate("/login");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-2.5 lg:px-0">
      <title>Forget Password - GameHub</title>
      <div className="card bg-base-100 w-full max-w-2xl shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold text-center">
            Reset Your Password
          </h1>
          <form onSubmit={handleForgetPassword}>
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input
                defaultValue={emailFromLoginPage}
                name="email"
                type="email"
                className="input w-full"
                placeholder="Email"
                required
              />

              <button className="btn btn-neutral mt-4">Reset Password</button>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
