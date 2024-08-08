import { Link } from 'react-router-dom';
import logo from '../../../../assets/light-logo.svg';
import { getCurrentYear } from '../../../utils';
import { youtube, twitter, linkedin } from '../../../../assets';

const Footer = () => {
  return (
    <footer className=" text-white bg-gray-950 py-16">
      <div className="w-11/12 mx-auto sm:grid grid-cols-4 space-y-12 sm:space-y-0 space-x-2">
        <div className="flex flex-col justify-between gap-5 col-span-2">
          <img
            src={logo}
            alt="Light Logo"
            width={280}
          />
          <div className='flex gap-14 md:mt-28 md:mb-10'>
            <img
              src={youtube}
              className="h-6"
              alt="Youtube Logo"
            />
            <img
              src={twitter}
              className="h-6"
              alt="Twitter Logo"
            />
            <img
              src={linkedin}
              className="h-6"
              alt="Linkedin Logo"
            />
          </div>
          <p>© {getCurrentYear()} To-Go Mobility</p>
        </div>

        <div className="mb-4 space-y-8">
          <h2 className="text-lg font-semibold">Product</h2>
          <ul className="space-y-8">
            <li><Link to="/ride" className="text-gray-400 hover:text-white">Ride</Link></li>
            <li><Link to="/drive-earn" className="text-gray-400 hover:text-white">Drive & Earn</Link></li>
            <li><Link to="/updates" className="text-gray-400 hover:text-white">Updates</Link></li>
          </ul>
        </div>

        <div className="mb-4 space-y-8">
          <h2 className="text-lg font-semibold">About Us</h2>
          <ul className="mt-2 space-y-8">
            <li><Link to="/about" className="text-gray-400 hover:text-white">About</Link></li>
            <li><Link to="/address" className="text-gray-400 hover:text-white">Address</Link></li>
            <li><Link to="/terms" className="text-gray-400 hover:text-white">Terms and Condition</Link></li>
            <li><Link to="/support" className="text-gray-400 hover:text-white">Customer Support & FAQ</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
