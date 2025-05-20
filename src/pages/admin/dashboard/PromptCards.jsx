import React, { useEffect } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
import { Layout } from "./components";
import { useSelector,useDispatch } from "react-redux";
import { getPromptsNotifications,deletePromptNotification } from "@/services/admin";
import { useQuery,useMutation,useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { useState } from "react";
import { newNotification } from "@/reducers/notificationReducer";
import { toggleLoader } from "@/reducers/loaderReducer";

function PromptCards() {
  const { token } = useSelector((state) => state.user);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const {
    data: notifications,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => getPromptsNotifications(token),
  });

  const [recipientType, setRecipientType] = useState("all");
  const [filterNotifications, setFilterNotifications] = useState(
    notifications ? notifications : []
  );
  const filterByRecipientType = (type) => {
    if (type === "all" || type === "") {
      setFilterNotifications(notifications);
    } else {
      const filtered = notifications.filter(
        (notification) => notification.recipient === type
      );
      setFilterNotifications(filtered);
    }
  };
  const handleRecipientTypeChange = (type) => {
    console.log(type);
    setRecipientType(type);
    filterByRecipientType(type);
  };
  useEffect(() => {
    if (notifications) {
      setFilterNotifications(notifications);
    }
  }, [notifications]);
  useEffect(() => {
    filterByRecipientType(recipientType);
  }, [recipientType]);
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const deleteNotificationMutation = useMutation({
    mutationFn: (id) => deletePromptNotification(token, id),
    onMutate: () => {
      dispatch(toggleLoader(true));
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["notifications"]);
      dispatch(
        newNotification({
          message: "Notification deleted successfully",
          type: "success",
        })
      );
      dispatch(toggleLoader(false));

    },
    onError: (error) => {
      dispatch(toggleLoader(false));
      dispatch(
        newNotification({
          message: error.message,
          type: "error",
        })
      );
    },
    onSettled: () => {
      queryClient.invalidateQueries(["notifications"]);
      setDeleteModalOpen(false);
    }
  });

  return (
    <div>
      <Layout
        pageTitle="Prompt Cards"
        pageSubtitle="Set Up Automated and Scheduled Notifications"
      >
        <div className="p-6 bg-white w-full h-full poppins rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base !leading-6 capitalize  font-bold">
              Scheduled Notifications
            </h2>
            <Link
              to={"/admin/prompt-cards/set-prompt"}
              className="text-yellow-500 font-bold text-[13.33px] !leading-4 "
            >
              Set up a prompt card
            </Link>
          </div>
          <div className="flex space-x-5 gap-5 mb-4  border-b border-b-gray-300 ">
            <button
              onClick={() => handleRecipientTypeChange("all")}
              className={`${
                recipientType === "all"
                  ? "text-yellow-500 border-b-[3px] border-yellow-500"
                  : "text-gray-500"
              }  px-4 text-center py-2`}
            >
              All
            </button>
            <button
              onClick={() => handleRecipientTypeChange("passenger")}
              className={`${
                recipientType === "passenger"
                  ? "text-yellow-500 border-b-[3px] border-yellow-500"
                  : "text-gray-500"
              }  px-4 text-center py-2`}
            >
              Passengers
            </button>
            <button
              onClick={() => handleRecipientTypeChange("driver")}
              className={`${
                recipientType === "driver"
                  ? "text-yellow-500 border-b-[3px] border-yellow-500"
                  : "text-gray-500"
              }  px-4 text-center py-2`}
            >
              Drivers
            </button>
          </div>
          <main>
            {isLoading && <p>Loading...</p>}
            {isError && (
              <p className="text-red-500">
                Error fetching notifications: {error.message}
              </p>
            )}
            {/* Notification List */}
            {/* Empty notification list */}
            {!isLoading && filterNotifications?.length === 0 && (
              <p className="text-gray-500">
                No notifications available{" "}
                {recipientType !== "all" ? `for ${recipientType}` : ""}.
              </p>
            )}
            {/* Notification Items */}

            <ul className="space-y-4">
              {/* Notification Items */}
              {filterNotifications?.map((notification, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center p-4 bg-white rounded-lg w-full">
                    <div className="flex-1">
                      <h3 className="font-semibold text-[13.33px]">
                        {notification.headline}
                      </h3>
                      <p className="text-gray-500 text-[11.33px]">
                        {notification.body}
                      </p>
                    </div>
                    <div className="w-[200px] text-center">
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg whitespace-nowrap text-[13.33px]">
                        {notification?.frequency.replace("_", " ")}
                      </span>
                    </div>
                    <div className="w-[100px] flex justify-end space-x-4">
                      <Link
                        to={`/admin/prompt-cards/${notification.id}`}
                        className="text-gray-500 cursor-pointer"
                      >
                        <FaPen className="text-gray-500 cursor-pointer" />
                      </Link>
                      <FaTrash className="text-red-500 cursor-pointer" onClick={() => setDeleteModalOpen(true)} />
                      {/* Delete Modal */}
                      <DeleteModal
                        isOpen={deleteModalOpen}
                        onClose={() => setDeleteModalOpen(false)}
                        onDelete={() => deleteNotificationMutation.mutate(notification.id)}
                        title={notification.headline}
                      />
                    </div>
                  </div>
                  <hr className="my-2" />
                </div>
              ))}
            </ul>
          </main>
        </div>
      </Layout>
    </div>
  );
}

export default PromptCards;
const DeleteModal = ({ isOpen, onClose, onDelete,title }) => {
  
  

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center 
        bg-[#00000040] z-50 
        transition-opacity ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="bg-white rounded-lg p-6 w-[450px]">
        <h3 className="text-lg font-semibold mb-4">Delete Notification</h3>
        <p>Are you sure you want to delete this notification
          <span className="font-semibold"> "{title}"</span>?</p>
        <div className="flex justify-end mt-4">
          <button
            onClick={onClose}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded mr-2"
          >
            Cancel
          </button>
          <button
            onClick={onDelete}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
