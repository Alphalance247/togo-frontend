import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "../components";
import {
  getNyscAdminRoutes,
  getNyscAnalytics,
} from "@/services/nysc";
import NyscStatCards from "./components/NyscStatCards";
import NyscSchedulesTable from "./components/NyscSchedulesTable";
import NyscScheduleFormModal from "./components/NyscScheduleFormModal";

/**
 * Departure management: create, edit, cancel and delete NYSC schedules.
 * Only admins get the write actions - Partners get a read-only view.
 */
const NyscSchedules = () => {
  const { token, user } = useSelector((state) => state.user);
  // Staff/superusers are the platform admins (mirrors Sidebar.jsx); Partners
  // reach this page read-only.
  const canManage = Boolean(user?.is_staff || user?.is_superuser || user?.user_type === "partner");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const { data: analytics, isLoading: isAnalyticsLoading } = useQuery({
    queryKey: ["nyscAnalyticsSummary", token],
    queryFn: () => getNyscAnalytics(token),
  });
  const { data: routesData } = useQuery({
    queryKey: ["nyscAdminRoutes", token],
    queryFn: () => getNyscAdminRoutes(token),
  });
  const routes = routesData?.routes || [];

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (schedule) => {
    setEditing(schedule);
    setFormOpen(true);
  };

  return (
    <div className="w-full poppins">
      <Layout
        pageTitle="NYSC Departures"
        pageSubtitle="Create and manage dated departures across every route"
      >
        <NyscStatCards summary={analytics?.summary} isLoading={isAnalyticsLoading} />

        <div className="mt-4">
          <NyscSchedulesTable
            canManage={canManage}
            routes={routes}
            onCreate={openCreate}
            onEdit={openEdit}
          />
        </div>

        <NyscScheduleFormModal
          open={formOpen}
          onOpenChange={setFormOpen}
          schedule={editing}
          routes={routes}
        />
      </Layout>
    </div>
  );
};

export default NyscSchedules;