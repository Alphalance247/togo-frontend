import darklogo from '../../../../assets/dark-logo.svg';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className='flex items-center space-x-20 my-10'>
            <img
                src={darklogo}
                className=""
                alt="Dark Logo"
            />
            <nav className='flex w-4/5 justify-between'>
                <ul className='flex gap-8 items-center'>
                    <li>
                        <Link 
                            to="/ride" 
                            className="hover:text-gray-700"
                        >
                            Ride
                        </Link>
                    </li>
                    <li>
                        <Link 
                            to="/drive-and-earn"  
                            className="hover:text-gray-700"
                        >
                            Drive & Earn
                        </Link>
                    </li>
                    <li>
                        <Link 
                            to="/about" 
                            className="hover:text-gray-700"
                        >
                            About
                        </Link>
                    </li>
                </ul>
                <div className='flex gap-8 items-center'>
                    <Link 
                        to="/signin" 
                        className="hover:text-gray-700"
                    >
                        Sign In
                    </Link>
                    <Link 
                        to="/signup/passenger" 
                        className="bg-gray-900 px-8 py-3 text-white rounded-lg z-10 hover:bg-gray-800 hover:text-gray-950 hover:font-semibold custom-button relative"
                    >
                        Sign Up
                    </Link>
                </div>
            </nav>
        </header>
    )
}

export default Header;
