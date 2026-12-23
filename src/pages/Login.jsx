import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import AuthContext from "../contexts/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const [error, setError] = useState("");
  const [forgetPasswordEmail, setForgetPasswordEmail] = useState("");
  const { loginUser, googleLogin } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  console.log(location);

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const passwordRegEx = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

    setError("");

    if (!passwordRegEx.test(password)) {
      setError(
        "Password must contain at least 6 characters, including one uppercase and one lowercase letter.",
      );
      return;
    }

    loginUser(email, password)
      .then((result) => {
        console.log(result.user);
        toast("Login successfully");
        e.target.reset();
        navigate(location.state || "/");
      })
      .catch((error) => {
        console.log(error.message);
        setError(error.code);
      });
  };

  const handleLoginWithGoogle = () => {
    googleLogin()
      .then((result) => {
        console.log(result.user);
        toast("Login successfully");
        navigate(location.state || "/");
      })
      .catch((error) => {
        console.log(error.message);
        setError(error.code);
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-2.5 lg:px-0">
      <title>Login - GameHub</title>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold text-center">Login now!</h1>
          <form onSubmit={handleLogin}>
            <fieldset className="fieldset">
              {/* email */}
              <label className="label">Email</label>
              <input
                onChange={(e) => setForgetPasswordEmail(e.target.value)}
                name="email"
                type="email"
                className="input"
                placeholder="Email"
                required
              />
              {/* password */}
              <label className="label">Password</label>
              <input
                name="password"
                type="password"
                className="input"
                placeholder="Password"
                required
              />
              <div>
                <Link
                  to="/forgetPassword"
                  state={{ email: forgetPasswordEmail }}
                  className="link link-hover"
                >
                  Forgot password?
                </Link>
              </div>
              <p className="text-xs text-red-500">{error}</p>
              <button className="btn btn-neutral mt-4 mb-2">Login</button>

              {/* Google */}
              <button
                type="button"
                onClick={handleLoginWithGoogle}
                className="btn bg-white text-black border-[#e5e5e5]"
              >
                <svg
                  aria-label="Google logo"
                  width="16"
                  height="16"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <g>
                    <path d="m0 0H512V512H0" fill="#fff"></path>
                    <path
                      fill="#34a853"
                      d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                    ></path>
                    <path
                      fill="#4285f4"
                      d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                    ></path>
                    <path
                      fill="#fbbc02"
                      d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                    ></path>
                    <path
                      fill="#ea4335"
                      d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                    ></path>
                  </g>
                </svg>
                Login with Google
              </button>
            </fieldset>
          </form>
          <p>
            New to our website? Please{" "}
            <Link
              to="/register"
              className="font-bold text-blue-500 hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
