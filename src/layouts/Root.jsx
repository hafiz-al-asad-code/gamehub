import React, { use } from "react";
import Navbar from "../components/Navbar/Navbar";
import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";
import Footer from "../components/Footer/Footer";
import AuthContext from "../contexts/AuthContext";

const Root = () => {
  const { loading } = use(AuthContext);

  return (
    <div>
      <Navbar></Navbar>
      {loading ? (
        <span className="loading loading-spinner loading-xl"></span>
      ) : (
        <Outlet></Outlet>
      )}
      <Footer></Footer>

      <ToastContainer></ToastContainer>
    </div>
  );
};

export default Root;
