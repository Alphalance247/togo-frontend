import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Layout } from "../components";
import {
  getNyscAnalytics,
  getNyscAdminRoutes,
  getNyscRoutesReport,
  deleteNyscRoute,
  updateNyscRoute,
} from "@/services/nysc";
import ConfirmModal from "@/components/ui/confirm-modal";
import NyscStatCards from "./components/NyscStatCards";
import NyscScheduleOccupancyCard from "./components/NyscScheduleOccupancyCard";
import NyscRoutesList from "./components/NyscRoutesList";
import NyscRouteFormModal from "./components/NyscRouteFormModal";
import NyscScheduleFormModal from "./components/NyscScheduleFormModal";
import { toggleLoader } from "@/reducers/loaderReducer";
import { newNotification } from "@/reducers/notificationReducer";

/**
 * Route inventory with fares, schedule counts and upcoming departures - plus
 * the admin actions to create / edit / toggle / delete routes and to schedule
 * new departures on any of them. Seats, occupancy, bookings and revenue live
 * on the Manage Schedules table; each departure links to its bookings detail
 * page.
 */
const NyscRoutes = () => {
  const { token, user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  // Platform admins are staff/superusers (see Sidebar.jsx + ProtectedRoute.jsx);
  // "admin" is not a user_type, so those two properties are the correct gate.
  const canManage = Boolean(user?.is_staff || user?.is_superuser);

  const [routeModalOpen, setRouteModalOpen] = useState(false);
  const [editingRoute, setEditingRoute] = useState(null);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [scheduleDefaultRouteId, setScheduleDefaultRouteId] = useState("");
  const [pendingDelete, setPendingDelete] = useState(null);
  const [pendingToggle, setPendingToggle] = useState(null);

  const { data: analytics, isLoading: isAnalyticsLoading } = useQuery({
    queryKey: ["nyscAnalyticsSummary", token],
    queryFn: () => getNyscAnalytics(token),
  });
  const { data: routesData, isLoading: isRoutesLoading } = useQuery({
    queryKey: ["nyscRoutesReport", token],
    queryFn: () => getNyscRoutesReport(token),
  });
  // Lightweight management list: powers the departure form's route picker.
  const { data: adminRoutesData } = useQuery({
    queryKey: ["nyscAdminRoutes", token],
    queryFn: () => getNyscAdminRoutes(token),
    enabled: canManage,
  });

  const adminRoutes = adminRoutesData?.routes || [];

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["nyscRoutesReport"] });
    queryClient.invalidateQueries({ queryKey: ["nyscAdminRoutes"] });
    queryClient.invalidateQueries({ queryKey: ["nyscAdminSchedules"] });
    queryClient.invalidateQueries({ queryKey: ["nyscAnalytics"] });
    queryClient.invalidateQueries({ queryKey: ["nyscAnalyticsSummary"] });
  };

  const openCreateRoute = () => {
    setEditingRoute(null);
    setRouteModalOpen(true);
  };

  const openEditRoute = (route) => {
    const managed = adminRoutes.find((item) => item.id === route.id) || route;
    setEditingRoute(managed);
    setRouteModalOpen(true);
  };

  const openAddDeparture = (route) => {
    setScheduleDefaultRouteId(String(route.id));
    setScheduleModalOpen(true);
  };

  const confirmToggle = async () => {
    dispatch(toggleLoader(true));
    try {
      await updateNyscRoute(token, pendingToggle.id, {
        is_active: !pendingToggle.is_active,
      });
      invalidate();
      dispatch(
        newNotification({
          message: pendingToggle.is_active
            ? "Route deactivated - no new bookings"
            : "Route activated",
          type: "success",
        })
      );
    } catch (error) {
      dispatch(newNotification({ message: error.message, type: "error" }));
    } finally {
      dispatch(toggleLoader(false));
    }
  };

  const confirmDelete = async () => {
    await deleteNyscRoute(token, pendingDelete.id);
    invalidate();
    dispatch(newNotification({ message: "Route deleted", type: "success" }));
  };

  return (
    <div className="w-full poppins">
      <Layout
        pageTitle="NYSC Routes & Departures"
        pageSubtitle="Fares, schedule counts and upcoming departures per route"
      >
        <NyscStatCards summary={analytics?.summary} isLoading={isAnalyticsLoading} />

        {canManage ? (
          <div className="mt-4 bg-white rounded-[11px] p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold">Route management</h2>
              <p className="text-xs text-[#B1B1B1]">
                Create corridors, adjust camp names and schedule departures.
              </p>
            </div>
            <button
              type="button"
              onClick={openCreateRoute}
              className="h-9 px-4 rounded-lg bg-gold-300 text-xs font-medium cursor-pointer hover:bg-gold-200"
            >
              + New route
            </button>
          </div>
        ) : null}

        <div className="mt-4">
          <NyscScheduleOccupancyCard
            departures={analytics?.schedule_occupancy || []}
            isLoading={isAnalyticsLoading}
          />
        </div>

        <div className="mt-4">
          <NyscRoutesList
            routes={routesData?.routes || []}
            isLoading={isRoutesLoading}
            canManage={canManage}
            onEdit={openEditRoute}
            onAddDeparture={openAddDeparture}
            onToggle={setPendingToggle}
            onDelete={setPendingDelete}
            onViewDeparture={(departure) =>
              navigate(`/admin/nysc-analytics/schedules/${departure.id}`)
            }
          />
        </div>

        <NyscRouteFormModal
          open={routeModalOpen}
          onOpenChange={setRouteModalOpen}
          route={editingRoute}
        />

        <NyscScheduleFormModal
          open={scheduleModalOpen}
          onOpenChange={setScheduleModalOpen}
          routes={adminRoutes}
          defaultRouteId={scheduleDefaultRouteId}
        />

        <ConfirmModal
          open={Boolean(pendingToggle)}
          onOpenChange={(open) => !open && setPendingToggle(null)}
          title={
            pendingToggle?.is_active
              ? "Deactivate this route?"
              : "Activate this route?"
          }
          description={
            pendingToggle
              ? pendingToggle.is_active
                ? `${pendingToggle.display_title} will be hidden from customers and stop taking bookings. Existing bookings are unaffected.`
                : `${pendingToggle.display_title} will become visible and bookable again.`
              : ""
          }
          confirmLabel={pendingToggle?.is_active ? "Deactivate" : "Activate"}
          onConfirm={confirmToggle}
        />

        <ConfirmModal
          open={Boolean(pendingDelete)}
          onOpenChange={(open) => !open && setPendingDelete(null)}
          title="Delete this route?"
          description={
            pendingDelete
              ? "Routes with bookings cannot be deleted - deactivate them instead."
              : ""
          }
          confirmLabel="Delete"
          onConfirm={confirmDelete}
        />
      </Layout>
    </div>
  );
};

export default NyscRoutes;
