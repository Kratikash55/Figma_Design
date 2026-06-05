import { useState } from "react";

import Logo from "../assets/images/Logo.png";
import ContactIcon from "../assets/images/Contact-icon.png";
import Menu from "../assets/images/Menu.png";

import Home from "../assets/images/Home.png";
import AboutUs from "../assets/images/AboutUs.png";
import OurServices from "../assets/images/Our Services.png";
import Pricing from "../assets/images/Pricing.png";
import FAQ from "../assets/images/FAQ.png";
import Contact from "../assets/images/Contact.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", icon: Home },
    { name: "About Us", icon: AboutUs },
    { name: "Our Services", icon: OurServices },
    { name: "Pricing", icon: Pricing },
    { name: "FAQ", icon: FAQ },
    { name: "Contact", icon: Contact },
  ];

  return (
    <>
      <nav className="w-full h-[100px]">
        <div className="max-w-[1240px] h-full mx-auto px-5 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center">
            <img src={Logo} alt="Logo" className="h-auto" />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-12">
            {navLinks.map((item) => (
              <li
                key={item.name}
                className={`cursor-pointer text-[16px] font-medium transition ${
                  item.name === "Home"
                    ? "text-[#4356D6]"
                    : "text-black hover:text-[#4356D6]"
                }`}
              >
                {item.name}
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <button
            className="
            hidden lg:flex
            items-center
            justify-center
            gap-[10px]
            w-[169px]
            h-[46px]
            bg-[#4356D6]
            border
            border-[#4356D6]
            text-white
            rounded-md
            transition-all
            duration-300
            hover:bg-white
            hover:text-[#4356D6]
            "
          >
            <img src={ContactIcon} alt="" />
            Contact Us
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden"
          >
            <img src={Menu} alt="Menu" />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/60 z-40"
            onClick={() => setOpen(false)}
          />

          {/* Drawer */}
          <div className="fixed top-0 right-0 w-[85%] max-w-[380px] h-screen bg-white z-50 px-6 py-5 overflow-y-auto">

            {/* Header */}
            <div className="flex items-center justify-between">
              <img src={Logo} alt="Logo" className="h-auto" />

              <button
                onClick={() => setOpen(false)}
                className="text-[#4356D6] text-4xl leading-none"
              >
                ×
              </button>
            </div>

            {/* Links */}
            <ul className="mt-14 space-y-9">
              {navLinks.map((item) => (
                <li
                  key={item.name}
                  className={`flex items-center gap-6 text-[18px] font-medium ${
                    item.name === "Home"
                      ? "text-[#4356D6]"
                      : "text-black"
                  }`}
                >
                  <img
                    src={item.icon}
                    alt={item.name}
                    className="w-5 h-5 object-contain"
                  />

                  {item.name}
                </li>
              ))}
            </ul>

            {/* Contact Button */}
            <button
              className="
              mt-10
              w-full
              h-[46px]
              bg-[#4356D6]
              text-white
              rounded-md
              text-[18px]
              font-medium
              "
            >
              Contact Us
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;