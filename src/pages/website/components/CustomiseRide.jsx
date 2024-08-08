import { frame1, google, apple } from '../../../../assets';
import { Link } from 'react-router-dom';

const CustomiseRide = () => {
    return (
        <section className="flex">
            <div>
                <h1>Get Ready To Go, From Anywhere You Are, To Anywhere You Want</h1>
                <p>With To-Go, you can effortlessly book rides at your bus stop with exact prices to your destination. Choose your driver, no geo-location billing, enjoy
                    and experience happiness.</p>
                <div>
                    <Link className="bg-gray-900">
                        <img src={google} alt="" />
                    </Link>
                    <Link className="bg-gray-900">
                        <img src={apple} alt="" />
                    </Link>
                </div>
            </div>
            <img
                src={frame1}
                className=""
                alt="Dark Logo"
            />
        </section>
    )
}

export default CustomiseRide