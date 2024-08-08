import { hero, google, apple } from '../../../../assets';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="flex min-h-dvh gap-20">
            <div className="w-1/2 space-y-8">
                <h1 className="text-6xl font-semibold">Get Ready To Go, From Anywhere You Are, To Anywhere You Want</h1>
                <p>With To-Go, you can effortlessly book rides at your bus stop with exact prices to your destination. Choose your driver, no geo-location billing, enjoy
                    and experience happiness.</p>
                <div className='flex gap-8 items-center'>
                    <Link className="bg-gray-900 flex gap-3 p-3 text-white rounded-lg z-10 hover:bg-gray-800 hover:text-gray-950 hover:font-semibold custom-button relative">
                        <img src={google} alt="" />
                        <span className='flex flex-col'>
                            <span>GET IT ON</span>
                            <span>Google Play</span>
                        </span>
                    </Link>
                    <Link className="bg-gray-900 flex gap-3 p-3 text-white rounded-lg z-10 hover:bg-gray-800 hover:text-gray-950 hover:font-semibold custom-button relative">
                        <img src={apple} alt="" />
                        <span className='flex flex-col'>
                            <span className="text-xs">Download on the</span>
                            <span>Apple Store</span>
                        </span>
                    </Link>
                </div>
            </div>
            <div>
                <img
                    src={hero}
                    width={500}
                    height={500}
                    className="w-full"
                    alt="Dark Logo"
                />
            </div>
        </section>
    )
}

export default Hero