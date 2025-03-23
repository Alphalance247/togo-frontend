import NavigateBack from "./NavigateBack";
// import vehicleImg from "../../../assets/rider-vehicle.png";
import { useEffect, useState, useRef } from "react";
import { getVehicleDetails, updateVehicleImage } from "../../services/rider";
import { useSelector, useDispatch } from "react-redux";
import { toggleLoader } from "../../reducers/loaderReducer";
import galleryImportIcon from "@assets/gallery-import-icon.png";
import { UploadIcon } from "lucide-react";
import { newNotification } from "@/reducers/notificationReducer";

const Vehicle = () => {
  const [vehicleDetails, setVehicleDetails] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const fileInputRef = useRef(null);

  const vehicleImg = previewImage || vehicleDetails?.car_pic;
  const token = useSelector((state) => state.user.token);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(toggleLoader(true));
    getVehicleDetails(token)
      .then((response) => {
        dispatch(toggleLoader(false));
        setVehicleDetails(response?.data);
      })
      .catch((error) => {
        dispatch(toggleLoader(false));
        console.log(error);
      });
  }, [token]);

  const handleFileSelect = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);

      const reader = new FileReader();
      reader.onload = (event) => {
        setPreviewImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      dispatch(toggleLoader(true));

      const formData = new FormData();
      formData.append("car_pic", selectedFile);

      const response = await updateVehicleImage(token, formData);

      dispatch(
        newNotification({
          message: "Vehicle Upload Success!",
          extraMessage: "",
          type: "success",
        })
      );

      setVehicleDetails({
        ...vehicleDetails,
        car_pic: response.data.car_pic || previewImage,
      });

      setSelectedFile(null);
      setPreviewImage(null);

      dispatch(toggleLoader(false));
    } catch (error) {
      dispatch(toggleLoader(false));
      dispatch(
        newNotification({
          message: "Error uploading image",
          extraMessage: error?.message,
          type: "error",
        })
      );
      console.error("Error uploading image:", error);
    }
  };

  return (
    <div className="max-w-[640px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
      <div className="w-full">
        <NavigateBack
          currentRoute="Vehicle"
          previousRoute={"settings"}
          currentRouteWidth=""
        />
      </div>

      <div className="flex flex-col">
        <div className="relative">
          {vehicleImg ? (
            <img className="rounded-xl" src={vehicleImg} alt="" />
          ) : (
            <div className="w-full h-[300px] flex items-center justify-center">
              <img
                className="bg-white border border-black  p-1 rounded-xl shadow-black shadow-2xl cursor-pointer"
                src={galleryImportIcon}
                alt="Select image"
                onClick={handleFileSelect}
              />
            </div>
          )}

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />

          {selectedFile && (
            <button
              onClick={handleUpload}
              className="absolute right-4 top-6 bg-white border border-black p-2 rounded-xl shadow-black shadow-2xl cursor-pointer flex items-center gap-1 hover:bg-black hover:text-white"
            >
              <UploadIcon size={16} />
              <span className="text-sm">Upload</span>
            </button>
          )}
          {!selectedFile && vehicleImg && (
            <img
              className="absolute right-4 top-6 bg-white border border-black  p-1 rounded-xl shadow-black shadow-2xl cursor-pointer"
              src={galleryImportIcon}
              alt="Select image"
              onClick={handleFileSelect}
            />
          )}
        </div>
        <div className="w-full h-[344px] flex flex-col gap-2 pb-4">
          <p className="w-full poppins leading-4 text-[13.33px] mt-4 font-medium text-[#121212] ">
            Vehicle Details
          </p>
          <div className="w-full flex flex-col justify-between h-[320px] rounded-[20px] py-6 px-4 bg-[#f3f3f3]">
            <div className="w-full h-8 flex justify-between items-center">
              <p className="w-fit leading-4 poppins text-[11.11px] text-[#949494]">
                Vehicle
              </p>
              <p className="w-fit leading-4 poppins text-[13.33px] text-[#1d1e1d]">
                {vehicleDetails?.type}
              </p>
            </div>
            {/* Horizontal Line */}
            <div className="w-full border-b border-[#dddddd]"></div>

            <div className="w-full h-8 flex justify-between items-center">
              <p className="w-fit leading-4 poppins text-[11.11px] text-[#949494]">
                Brand
              </p>
              <p className="w-fit leading-4 poppins text-[13.33px] text-[#1d1e1d]">
                {vehicleDetails?.brand}
              </p>
            </div>
            {/* Horizontal Line */}
            <div className="w-full border-b border-[#dddddd]"></div>

            <div className="w-full h-8 flex justify-between items-center">
              <p className="w-fit leading-4 poppins text-[11.11px] text-[#949494]">
                Plate Number
              </p>
              <p className="w-fit leading-4 poppins text-[13.33px] text-[#1d1e1d]">
                {vehicleDetails?.plate_no}
              </p>
            </div>
            {/* Horizontal Line */}
            <div className="w-full border-b border-[#dddddd]"></div>

            {/* <div className="w-full h-8 flex justify-between items-center">
              <p className="w-fit leading-4 poppins text-[11.11px] text-[#949494]">
                {"Driver's License"}
              </p>
              <p className="w-fit leading-4 poppins text-[13.33px] text-[#1d1e1d]">
                123ndbyt6578f34
              </p>
            </div> */}
            {/* Horizontal Line */}
            {/* <div className="w-full border-b border-[#dddddd]"></div> */}

            <div className="w-full h-8 flex justify-between items-center">
              <p className="w-fit leading-4 poppins text-[11.11px] text-[#949494]">
                Seat Capacity
              </p>
              <p className="w-fit leading-4 poppins text-[13.33px] text-[#1d1e1d]">
                {vehicleDetails?.seat_cap}
              </p>
            </div>
            {/* Horizontal Line */}
            <div className="w-full border-b border-[#dddddd]"></div>

            {/* <div className="w-full h-8 flex justify-between items-center">
              <p className="w-fit leading-4 poppins text-[11.11px] text-[#949494]">
                Mileage
              </p>
              <p className="w-fit leading-4 poppins text-[13.33px] text-[#1d1e1d]">
                124567
              </p>
            </div> */}
            {/* Horizontal Line */}
            {/* <div className="w-full border-b border-[#dddddd]"></div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vehicle;
