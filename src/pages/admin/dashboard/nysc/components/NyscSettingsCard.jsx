/* eslint-disable react/prop-types */
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Skeleton } from "@mui/material";
import { getNyscSettings, updateNyscSettings } from "@/services/nysc";
import { toggleLoader } from "@/reducers/loaderReducer";
import { newNotification } from "@/reducers/notificationReducer";

/**
 * NYSC feature switch: turns the WhatsApp booking entry point on/off.
 * Only platform admins (staff) may change it - regulators see it read-only.
 */
const NyscSettingsCard = () => {
  const { token, user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  // Staff/superusers are the platform admins (mirrors Sidebar.jsx).
  const canManage = Boolean(user?.is_staff || user?.is_superuser);

  const { data, isLoading } = useQuery({
    queryKey: ["nyscSettings", token],
    queryFn: () => getNyscSettings(token),
  });

  const mutation = useMutation({
    mutationFn: (enabled) =>
      updateNyscSettings(token, { whatsapp_booking_enabled: enabled }),
    onMutate: () => dispatch(toggleLoader(true)),
    onSuccess: (response) => {
      queryClient.setQueryData(["nyscSettings", token], response);
      dispatch(
        newNotification({
          message: response.whatsapp_booking_enabled
            ? "WhatsApp NYSC booking enabled"
            : "WhatsApp NYSC booking disabled",
          type: "success",
        })
      );
    },
    onError: (error) =>
      dispatch(newNotification({ message: error.message, type: "error" })),
    onSettled: () => dispatch(toggleLoader(false)),
  });

  const enabled = Boolean(data?.whatsapp_booking_enabled);

  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-[10px] text-[#B1B1B1]">WhatsApp Booking</p>
        {isLoading ? (
          <Skeleton variant="text" width={220} height={28} className="mt-1" />
        ) : (
          <p className="text-lg font-semibold mt-1 text-[#343434]">
            {enabled ? "Booking is live on WhatsApp" : "Booking is switched off"}
          </p>
        )}
        <p className="text-[10px] text-[#B1B1B1] mt-1">
          Controls the 🎓 NYSC Ride Booking option in WhatsApp conversations.
        </p>
      </div>
      <button
        type="button"
        disabled={!canManage || isLoading || mutation.isPending}
        onClick={() => mutation.mutate(!enabled)}
        className={`h-9 px-4 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
          enabled
            ? "bg-[#FDECEA] text-[#D92D20] hover:bg-[#FBD9D5]"
            : "bg-gold-300 text-[#1D1E1D] hover:bg-gold-200"
        } ${canManage ? "" : "opacity-60 cursor-not-allowed"}`}
        title={canManage ? "" : "Only admins can change this setting"}
      >
        {mutation.isPending
          ? "Saving..."
          : enabled
            ? "Disable booking"
            : "Enable booking"}
      </button>
    </div>
  );
};

export default NyscSettingsCard;