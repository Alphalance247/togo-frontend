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
import ConfirmModal from "@/components/ui/confirm-modal";

function PromptCards() {
  const { token } = useSelector((state) => state.user);
  const [deleteTarget, setDeleteTarget] = useState(null);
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
    }
  });

  return (
    <div>
      <Layout
        pageTitle="Prompt Cards"
        pageSubtitle="Set Up Automated and Scheduled Notifications"
      >
        <div className="p-6 bg-white w-full h-full poppins rounded-lg">
          <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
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
          <div className="flex flex-wrap space-x-5 gap-x-5 gap-y-2 mb-4  border-b border-b-gray-300 ">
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
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 md:gap-0 p-4 bg-white rounded-lg w-full">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[13.33px]">
                        {notification.headline}
                      </h3>
                      <p className="text-gray-500 text-[11.33px]">
                        {notification.body}
                      </p>
                    </div>
                    <div className="w-full md:w-[200px] text-center">
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg whitespace-nowrap text-[13.33px]">
                        {notification?.frequency.replace("_", " ")}
                      </span>
                    </div>
                    <div className="w-full md:w-[100px] flex justify-start md:justify-end space-x-4">
                      <Link
                        to={`/admin/prompt-cards/${notification.id}`}
                        className="text-gray-500 cursor-pointer"
                      >
                        <FaPen className="text-gray-500 cursor-pointer" />
                      </Link>
                      <FaTrash className="text-red-500 cursor-pointer" onClick={() => setDeleteTarget(notification)} />
                    </div>
                  </div>
                  <hr className="my-2" />
                </div>
              ))}
            </ul>
          </main>
        </div>
      </Layout>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Delete Notification"
        description={
          deleteTarget
            ? `Are you sure you want to delete the notification "${deleteTarget.headline}"? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete"
        loadingLabel="Deleting..."
        onConfirm={() => deleteNotificationMutation.mutateAsync(deleteTarget.id)}
      />
    </div>
  );
}

export default PromptCards;
