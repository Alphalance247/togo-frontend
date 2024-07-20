import EmptyPage from "../common/EmptyPage";
import NavigateBack from "../common/NavigateBack";
import { Link } from "react-router-dom";
import NavBar from "./NavBar";
import messageProfilePic1 from "../../../assets/message-profile-pic-2.png";
import editIcon from "../../../assets/rider-edit-icon.png";
import email from '../../../assets/emailSupportIcon.png';
import arrowRight from "../../../assets/rider-arrow-right.png";
import facebook from '../../../assets/facebookSupportIcon.png';
import instagram from '../../../assets/instagramSupportIcon.png';
import twitter from '../../../assets/twitterSupportIcon.png';
import linkedin from '../../../assets/linkedinSupportIcon.png';
import mapIcon from "../../../assets/rider-map.png";
import locationIcon from "../../../assets/rider-location.png";
import cardIcon from "../../../assets/rider-card.png";
import logoutIcon from "../../../assets/rider-logout.png";
import clockIcon from "../../../assets/rider-clock-grey.png";
import infoCircle from "../../../assets/rider-info-circle.png";
import { useNavigate } from "react-router-dom";
const Support = () => {
  return (
    <div className="max-w-[390px] h-screen w-full mx-auto mt-4 mb-2">
      <div className="w-full">
        <NavigateBack
          currentRoute="Support"
          previousRoute={`settings`}
        />
      </div>
      <div className="ml-4">
        {/* <EmptyPage text={"Not availble. Coming soon."} /> */}
        <div className="w-full flex flex-col gap-8 mt-10">
          <a href="mailto:sodiqolamilekanalabi@togomobility.com" className="border-b pb-4">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit flex gap-4 items-center">
                <img className="w-8 h-8" src={email} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Email
                </p>
              </div>
              <img className="w-4 h-4" src={arrowRight} alt="" />
            </div>
          </a>

          <a href="https://www.facebook.com/Togoride" className="border-b pb-4">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit flex gap-4 items-center">
                <img className="w-8 h-8" src={facebook} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Facebook
                </p>
              </div>
              <img className="w-4 h-4" src={arrowRight} alt="" />
            </div>
          </a>

          <a href="https://www.instagram.com/togo_mobility/" className="border-b pb-4">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit flex gap-4 items-center">
                <img className="w-8 h-8" src={instagram} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Instagram
                </p>
              </div>
              <img className="w-4 h-4" src={arrowRight} alt="" />
            </div>
          </a>

          <a href="https://x.com/togo188079" className="border-b pb-4">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit flex gap-4 items-center">
                <img className="w-8 h-8" src={twitter} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Twitter
                </p>
              </div>
              <img className="w-4 h-4" src={arrowRight} alt="" />
            </div>
          </a>

          <a href="https://www.linkedin.com/company/togo-mobility" className="border-b pb-4">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit flex gap-4 items-center">
                <img className="w-8 h-8" src={linkedin} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Linkedin
                </p>
              </div>
              <img className="w-4 h-4" src={arrowRight} alt="" />
            </div>
          </a>
          

        </div>
      </div>
    </div>
  );
};

export default Support;
