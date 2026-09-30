import { Layout } from "./components"
import { useQuery,useMutation } from "@tanstack/react-query"
import { useSelector, useDispatch } from "react-redux";
import { getPromptNotification,updatePromptNotification } from "@/services/admin"
import { useParams,useNavigate,Link } from "react-router-dom"
import { useState, useEffect } from "react"
import PromptSchedule from "./components/PromptSchedule"
import moment from "moment"
import { toggleLoader } from "@/reducers/loaderReducer";
import { newNotification } from "@/reducers/notificationReducer";
const PromptCardEdit = () => { 
    const { id } = useParams()
    const { token } = useSelector((state) => state.user)
    const {
        data: notification,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["notification", id],
        queryFn: () => getPromptNotification(token, id),
    })
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [recipient, setRecipient] = useState([]); // Default to "all"
    const [headline, setHeadline] = useState("");
    const [body, setBody] = useState("");
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());
    const [hasEndDate, setHasEndDate] = useState(true);
    const [startTime, setStartTime] = useState("09:00");
    const [endTime, setEndTime] = useState("17:00");
    const [inactivityHours, setInactivityHours] = useState(0);
    const [timeOption, setTimeOption] = useState("specific"); // "specific" or "inactivity"
    const [frequency, setFrequency] = useState("rush_hour");
    useEffect(() => {
      if (notification) {
        const notificationRecipient = notification?.recipient;
        setRecipient((prev) => {
          // If recipient is already "all"
          if (notificationRecipient === "all") {
            return ["all"];
          }
          if (
            notificationRecipient === "driver" ||
            notificationRecipient === "passenger"
          ) {
            return [notificationRecipient];
          }
          return prev;
        });
        setHeadline(notification?.headline);
        setBody(notification?.body);

        setStartDate(new Date(notification?.start_date));
        setEndDate(
          notification?.end_date ? new Date(notification?.end_date) : new Date()
        );
        setHasEndDate(notification?.no_end_date);
        setStartTime(notification?.start_time);
        setEndTime(notification?.end_time);
        setInactivityHours(notification?.hours_of_inactivity);
        setTimeOption(notification?.time_option);
        setFrequency(notification?.frequency);
      }
    }, [notification]);
    const handleDriverCheckboxChange = (e) => {
      setRecipient((prev) => {
        if (e.target.checked) {
          if (prev.includes("passenger")) {
            return ["all"];
          }

          if (!prev.includes("driver")) {
            return [...prev, "driver"];
          }
        } else {
          return prev.filter((item) => item !== "driver" && item !== "all");
        }
        return prev;
      });
    };

    const handlePassengerCheckboxChange = (e) => {
      setRecipient((prev) => {
        if (e.target.checked) {
          // If driver is already in prev, go to all
          if (prev.includes("driver")) {
            return ["all"];
          }
          // If passenger is not already in prev, add it
          if (!prev.includes("passenger")) {
            return [...prev, "passenger"];
          }
        } else {
          // Remove passenger, and if 'all' was selected, remove 'all'
          return prev.filter((item) => item !== "passenger" && item !== "all");
        }
        return prev;
      });
    };
    const promptMutate = useMutation({
      mutationFn: (data) => updatePromptNotification(token, id, data),
      onMutate: () => {
        dispatch(toggleLoader(true));
      },
      onSuccess: (response) => {
        console.log(response);
        dispatch(
          newNotification({
            message: "Prompt notification updated successfully",
            extraMessage: "",
            type: "success",
          })
        );
        navigate("/admin/prompt-cards");
        // Handle success, e.g., show a success message or redirect
      },
      onError: (error) => {
        dispatch(
          newNotification({
            message: error.response?.data?.message || error.message,
            type: "error",
          })
        );
        console.error("Error updating prompt notification:", error);
        // Handle error, e.g., show an error message
      },
      onSettled: () => {
        dispatch(toggleLoader(false));
      },
    });
  
    useEffect(() => {
        console.log("Recipient:", recipient);
     },[recipient]);
    const submitHandler = (e) => {
        e.preventDefault();
        const data = {
            recipient: recipient.includes("all") ? "all" : recipient[0] || null, // Send "all" or the single recipient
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
                console.error("Error updating prompt notification:", error);
                // Handle error, e.g., show an error message
            },
        });
    }

    return (
        <Layout
            pageTitle="Edit Prompt Card"
            pageSubtitle="Edit the prompt card details"
        >
            <div className="p-8 bg-white w-full h-full poppins rounded-lg">
                      <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
                        <h2 className="text-xl font-semibold">
                          Edit prompt notification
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
                              Save Edit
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
    )
}
export default PromptCardEdit