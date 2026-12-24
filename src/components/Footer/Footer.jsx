import React from "react";

const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal footer-center bg-neutral text-neutral-content p-4">
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved by GameHub
        </p>
      </aside>
    </footer>
  );
};

export default Footer;
