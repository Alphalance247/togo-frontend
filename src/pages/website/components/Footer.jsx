import { Link } from "react-router-dom";
import logo from "../../../../assets/light-logo.svg";
import { getCurrentYear } from "../../../utils";
import {
  AiOutlineFacebook,
  AiOutlineInstagram,
  AiOutlineLinkedin,
  AiOutlineTwitter,
} from "react-icons/ai";

const socialMediaLinks = [
  {
    href: "https://www.instagram.com/togo_mobility",
    title: "Instagram",
    icon: <AiOutlineInstagram className="w-6 h-6" />,
  },
  {
    href: "https://www.facebook.com/Togoride",
    title: "Facebook",
    icon: <AiOutlineFacebook className="w-6 h-6" />,
  },
  {
    href: "https://x.com/togo188079",
    title: "Twitter",
    icon: <AiOutlineTwitter className="w-6 h-6" />,
  },
  {
    href: "https://www.linkedin.com/company/togo-mobility",
    title: "LinkedIn",
    icon: <AiOutlineLinkedin className="w-6 h-6" />,
  },
];

const footerLinks = [
  { text: "Customer Support & FAQ", href: "#" },
  { text: "About Us", href: "#" },
  { text: "Terms and Condition", href: "#" },
  { text: "Updates", href: "#" },
];

const Footer = () => (
  <footer className="py-16 text-white bg-black font-poppins">
    <div className="w-11/12 mx-auto">
      <div className="flex-col items-center justify-between gap-8 mb-16 md:flex-row md:flex md:gap-4 md:items-start">
        <div className="max-w-xs space-y-6">
          <img src={logo} alt="To-Go Logo" className="w-[180px]" />
          <p className="text-sm text-gray-300">
            Street Address, SecondaryAddress(apartment, block), ZipCode, City,
            State, Country
          </p>
        </div>
        <div className="flex flex-col gap-y-8 mt-9 pl-3 md:flex md:flex-row md:flex-wrap md:gap-x-6 md:pl-0 md:gap-y-6 lg:gap-x-24">
          {footerLinks.map((link, index) => (
            <Link
              key={index}
              to={link.href}
              className={`${
                link.text === "Terms and Condition"
                  ? "text-white"
                  : "text-gray-300"
              } transition-colors hover:text-white`}
            >
              {link.text}
            </Link>
          ))}
        </div>
      </div>
      <div className="w-full h-[1.2px] mb-12 bg-white" />
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex justify-between gap-6">
          {socialMediaLinks.map((link, index) => (
            <div>
              <a
                key={index}
                href={link.href}
                title={link.title}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-colors hover:text-gray-300"
              >
                {link.icon}
              </a>
            </div>
          ))}
        </div>
        <p className="text-gray-400">© {getCurrentYear()} To-Go Mobility</p>
      </div>
    </div>
  </footer>
);

export default Footer;
