import riderPic from "../../../assets/message-profile-pic-3.png";

const MediumSizedNotification = () => {
  return (
    <div className="w-[90%] max-w-[390px] fixed top-4 poppins h-[151px] rounded-[30px] border border-[#25BC73] py-6 px-[22px] bg-[#eafff5] mx-auto flex flex-col justify-between z-[200]">

        <div className="flex gap-4 h-10 items-center">
            <img src={riderPic} className="w-10 h-10" />
            <p className="text-[14.75px]"><span className="font-bold">Daniel (Rider)</span> has start your ride <br />to <span className="font-bold">Gwagalada</span></p>
        </div>

        <button className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center">Yes confirmed!</button>
    </div>
  )
}

export default MediumSizedNotification