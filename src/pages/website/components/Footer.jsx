import { Link } from "react-router-dom";
import logo from "../../../../assets/light-logo.svg";
import { getCurrentYear } from "../../../utils";
import { youtube, twitter, linkedin, facebook } from "../../../../assets";

const Footer = () => {
  return (
    <footer className="text-white bg-gray-950 py-16 font-poppins">
      <div className="w-11/12 mx-auto sm:grid grid-cols-4 space-y-12 sm:space-y-0 space-x-2">
        <div className="flex flex-col justify-between gap-5 col-span-2">
          <img src={logo} alt="Light Logo" width={280} />
          <div className="flex gap-14 md:mt-28 md:mb-10">
            <a href="https://www.facebook.com/Togoride" title="Facebook">
              <img src={facebook} className="h-7 w-8" alt="Facebook Logo" />
            </a>
            <a href="https://x.com/togo188079" title="Twitter">
              <img src={twitter} className="h-6" alt="Twitter Logo" />
            </a>
            <a href="https://www.linkedin.com/company/togo-mobility" title="LinkedIn">
              <img src={linkedin} className="h-6" alt="LinkedIn Logo" />
            </a>
          </div>
          <p>© {getCurrentYear()} To-Go Mobility</p>
        </div>

        <div className="mb-4 space-y-8">
          <h2 className="text-lg font-semibold">Product</h2>
          <ul className="space-y-8">
            <li>
              <a
                href="#ride"
                title="Ride with Us"
                className="text-gray-400 hover:text-white"
              >
                Ride
              </a>
            </li>
            <li>
              <a
                href="#drive-and-earn"
                title="Drive & Earn with Us"
                className="text-gray-400 hover:text-white"
              >
                Drive & Earn
              </a>
            </li>
            <li>
              <a
                href="#"
                title="Latest Updates"
                className="text-gray-400 hover:text-white"
              >
                Updates
              </a>
            </li>
          </ul>
        </div>

        <div className="mb-4 space-y-8">
          <h2 className="text-lg font-semibold">About Us</h2>
          <ul className="mt-2 space-y-8">
            <li>
              <a
                href="#about"
                title="Learn About Us"
                className="text-gray-400 hover:text-white"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#"
                title="Our Address"
                className="text-gray-400 hover:text-white"
              >
                Address
              </a>
            </li>
            <li>
              <Link
                to="/privacy-policy"
                title="Privacy Policy"
                className="text-gray-400 hover:text-white"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <a
                href="#"
                title="Customer Support & FAQ"
                className="text-gray-400 hover:text-white"
              >
                Customer Support & FAQ
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
