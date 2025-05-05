import { Layout } from "./components";
import PromptSchedule from "./components/PromptSchedule";
const SetPrompt = () => {
  return (
    <div>
      <Layout
        pageTitle="Set Prompt"
        pageSubtitle="Set Up Automated and Scheduled Notifications"
      >
        <div className="p-8 bg-white w-[990px] h-[780px] poppins rounded-lg">
          <h2 className="text-xl font-semibold">
            Customize a prompt notification
          </h2>
          <form className="mt-4 flex gap-10">
            <div className="w-[400px]">
              <h3 className="text-[#b1b1b1] px-5 text-base font-bold !leading-6  ">
                Recipients
              </h3>
              <div className="flex mt-6 flex-col items-start gap-3">
                <label
                  className="flex items-center gap-2"
                  htmlFor="recipientType"
                >
                  <input
                    type="checkbox"
                    name="recipientType"
                    id="driver"
                    className="custom-checkbox "
                  />
                  <span className="text-[#343434] text-[13.33px] font-bold !leading-4  ">
                    Drivers
                  </span>
                </label>
                <label
                  className="flex items-center gap-2"
                  htmlFor="recipientType"
                >
                  <input
                    type="checkbox"
                    name="recipientType"
                    id="passenger"
                    className="custom-checkbox "
                  />
                  <span className="text-[#343434] text-[13.33px] font-bold !leading-4  ">
                    Passengers
                  </span>
                </label>
              </div>
              
              <PromptSchedule />
            </div>
            <div className="w-[400px]">
              <h3 className="text-[#b1b1b1] px-5 text-base font-bold !leading-6  ">
                Configure message
              </h3>
              <div className="mt-6 flex flex-col gap-3 ">
                <label htmlFor="heading" className="flex flex-col gap-3 ">
                  <span className="font-bold text-[13.33px] ">Header</span>
                  <input
                    type="text"
                    name="heading"
                    maxLength={52}
                    id="heading"
                    className="w-full bg-[#f3f3f3] text-[13.33px] font-bold text-[#121212] outline-0 p-3 flex gap-2.5 rounded-[10px] "
                  />
                  <span className="font-bold text-[9.26px] text-[#b1b1b1] ">
                    {" "}
                    of 52 max characters
                  </span>
                </label>
                <label htmlFor="message">
                  <textarea
                    name="message"
                    id="message"
                    maxLength={150}
                    rows={5}
                    placeholder="Enter the message you want to display"
                    className="w-full bg-[#f3f3f3] text-[13.33px] font-bold text-[#121212] outline-0 p-3 flex gap-2.5 rounded-[10px] "
                  />
                  <span className="font-bold text-[9.26px] text-[#b1b1b1] ">
                    of 150 max characters
                  </span>
                </label>
              </div>
            </div>
          </form>
        </div>
      </Layout>
     
    </div>
  );
};
export default SetPrompt;
