import darklogo from '../../../../assets/dark-logo.svg';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header >
            <img
                src={darklogo}
                className=""
                alt="Dark Logo"
            />
            <nav>
                <ul>
                    <li>
                        <Link to="/ride">Ride</Link>
                    </li>
                    <li>
                        <Link to="/drive-and-earn">Drive & Earn</Link>
                    </li>
                    <li>
                        <Link to="/about">About</Link>
                    </li>
                </ul>
            </nav>
            <div>
                <Link to="/signin">Sign In</Link>
                <Link to="/signup/passenger" className="bg-gray-900 px-10 py-4">Sign Up</Link>
            </div>
        </header>
    )
}

export default Header