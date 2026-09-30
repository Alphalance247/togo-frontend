import { Layout } from "./components";
import PromptSchedule from "./components/PromptSchedule";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useMutation } from "@tanstack/react-query";
import { createPromptNotification } from "@/services/admin";
import moment from "moment";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toggleLoader } from "@/reducers/loaderReducer";
import { newNotification } from "@/reducers/notificationReducer";

const SetPrompt = () => {
  const dispatch = useDispatch();
  const [recipient, setRecipient] = useState([]);
  const [headline, setHeadline] = useState("");
  const [body, setBody] = useState("");
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [hasEndDate, setHasEndDate] = useState(true);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");
  const [inactivityHours, setInactivityHours] = useState(0);
  const [timeOption, setTimeOption] = useState("specific");
  const [frequency, setFrequency] = useState("rush_hour");
  const { token } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const handleDriverCheckboxChange = (e) => {
    if (e.target.checked) {
      setRecipient((prev) => {
        const updated = [...prev, "driver"];
        return updated.length === 2 ? ["all"] : updated;
      });
    } else {
      setRecipient((prev) => prev.filter((item) => item !== "driver"));
    }
  };

  const handlePassengerCheckboxChange = (e) => {
    if (e.target.checked) {
      setRecipient((prev) => {
        const updated = [...prev, "passenger"];
        return updated.length === 2 ? ["all"] : updated;
      });
    } else {
      setRecipient((prev) => prev.filter((item) => item !== "passenger"));
    }
  };
  const promptMutate = useMutation({
    mutationFn: (data) => createPromptNotification(token, data),
    onMutate: () => {
      dispatch(toggleLoader(true));
    },
    onSuccess: () => {
      dispatch(
        newNotification({
          message: "New prompt successfully added",
          extraMessage: "",
          type: "success",
        })
      );
    },
    onError: () => {
      dispatch(
        newNotification({
          message: "Failed to add prompt notification",
          type: "error",
        })
      );
    },
    onSettled: () => {
      dispatch(toggleLoader(false));
    },
  });
  const submitHandler = (e) => {
    e.preventDefault();

    const data = {
      recipient: recipient.includes("all") ? "all" : recipient[0] || null,
      headline,
      body,
      start_date: moment(startDate).format("YYYY-MM-DD"),
      end_date: !hasEndDate ? moment(endDate).format("YYYY-MM-DD") : null,
      no_end_date: hasEndDate,
      start_time: moment(startTime, ["HH:mm", "h:mm A"]).format("HH:mm"),
end_time: moment(endTime, ["HH:mm", "h:mm A"]).format("HH:mm"),
      hours_of_inactivity: inactivityHours,
      after: timeOption === "inactivity" ? true : false,
      frequency,
    };

    console.log(data);

    promptMutate.mutate(data, {
      onSuccess: (response) => {
        console.log("Mutation successful:", response);
        // Optionally, navigate to another page or show a success message
        navigate("/admin/prompt-cards");
      },
      onError: (error) => {
        console.error("Mutation failed:", error);
      },
    });
  };

  return (
    <div>
      <Layout
        pageTitle="Set Prompt"
        pageSubtitle="Set Up Automated and Scheduled Notifications"
      >
        <div className="p-8 bg-white w-full h-full poppins rounded-lg">
          <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
            <h2 className="text-xl font-semibold">
              Customize a prompt notification
            </h2>
            <Link
              to={"/admin/prompt-cards"}
              className="text-yellow-500 font-bold text-[13.33px] !leading-4 "
            >
              Scheduled Notifications
            </Link>
          </div>
          <form className="mt-4 flex flex-col md:flex-row gap-6 md:gap-10" onSubmit={submitHandler}>
            <div className="w-full md:w-[400px]">
              <h3 className="text-[#b1b1b1] px-5 text-base font-bold !leading-6">
                Recipients
              </h3>
              <div className="flex mt-6 flex-col items-start gap-3">
                <label className="flex items-center gap-2" htmlFor="driver">
                  <input
                    type="checkbox"
                    name="recipientType"
                    id="driver"
                    className="custom-checkbox"
                    checked={
                      recipient.includes("driver") || recipient.includes("all")
                    }
                    onChange={handleDriverCheckboxChange}
                  />
                  <span className="text-[#343434] text-[13.33px] font-bold !leading-4">
                    Drivers
                  </span>
                </label>
                <label className="flex items-center gap-2" htmlFor="passenger">
                  <input
                    type="checkbox"
                    name="recipientType"
                    id="passenger"
                    className="custom-checkbox"
                    checked={
                      recipient.includes("passenger") ||
                      recipient.includes("all")
                    }
                    onChange={handlePassengerCheckboxChange}
                  />
                  <span className="text-[#343434] text-[13.33px] font-bold !leading-4">
                    Passengers
                  </span>
                </label>
              </div>

              <PromptSchedule
                startDate={startDate}
                setStartDate={setStartDate}
                endDate={endDate}
                setEndDate={setEndDate}
                hasEndDate={hasEndDate}
                setHasEndDate={setHasEndDate}
                startTime={startTime}
                setStartTime={setStartTime}
                endTime={endTime}
                setEndTime={setEndTime}
                inactivityHours={inactivityHours}
                setInactivityHours={setInactivityHours}
                timeOption={timeOption}
                setTimeOption={setTimeOption}
                frequency={frequency}
                setFrequency={setFrequency}
              />

              <div className="flex items-center gap-10 mt-10">
                <button
                  type="submit"
                  className="bg-[#1d1e1d] text-white text-base font-bold !leading-6 px-10 py-2 rounded-[10px] border  hover:bg-[#121212] hover:text-white transition duration-300 ease-in-out"
                >
                  Save
                </button>
                <button
                  type="reset"
                  className="bg-white text-[#1d1e1d] text-base font-bold !leading-6 px-10 py-2 rounded-[10px] border border-[#1d1e1d] hover:bg-[#121212] hover:text-white transition duration-300 ease-in-out"
                >
                  Cancel
                </button>
              </div>
            </div>
            <div className="w-full md:w-[400px]">
              <h3 className="text-[#b1b1b1] px-5 text-base font-bold !leading-6">
                Configure message
              </h3>
              <div className="mt-6 flex flex-col gap-3">
                <label htmlFor="heading" className="flex flex-col gap-3">
                  <span className="font-bold text-[13.33px]">Header</span>
                  <input
                    type="text"
                    name="heading"
                    maxLength={52}
                    id="heading"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="w-full bg-[#f3f3f3] text-[13.33px] font-bold text-[#121212] outline-0 p-3 flex gap-2.5 rounded-[10px]"
                  />
                  <span className="font-bold text-[9.26px] text-[#b1b1b1]">
                    {headline.length} of 52 max characters
                  </span>
                </label>
                <label htmlFor="message">
                  <textarea
                    name="message"
                    id="message"
                    maxLength={150}
                    rows={5}
                    placeholder="Enter the message you want to display"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    className="w-full bg-[#f3f3f3] text-[13.33px] font-bold text-[#121212] outline-0 p-3 flex gap-2.5 rounded-[10px]"
                  />
                  <span className="font-bold text-[9.26px] text-[#b1b1b1]">
                    {body.length} of 150 max characters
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
