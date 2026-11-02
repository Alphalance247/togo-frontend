import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, ToggleLeft, ToggleRight, Trash2 } from "lucide-react";
import { Layout } from "../components";
import {
  getPartnerRoutes,
  deletePartnerRoute,
  updatePartnerRoute,
} from "@/services/partner";
import PartnerRouteFormModal from "./components/PartnerRouteFormModal";
import ConfirmModal from "@/components/ui/confirm-modal";
import NyscRowActions from "../nysc/components/NyscRowActions";

const PartnerRoutes = () => {
  const { token } = useSelector((s) => s.user);
  const qc = useQueryClient();
  const { data: routes = [] } = useQuery({
    queryKey: ["partnerRoutes", token],
    queryFn: () => getPartnerRoutes(token),
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  const list = Array.isArray(routes) ? routes : routes?.results || [];

  const removeRoute = (r) => setPendingDelete(r);

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    await deletePartnerRoute(token, pendingDelete.id);
    qc.invalidateQueries({ queryKey: ["partnerRoutes"] });
    setPendingDelete(null);
  };

  const toggleRoute = async (r) => {
    await updatePartnerRoute(token, r.id, { is_active: !r.is_active });
    qc.invalidateQueries({ queryKey: ["partnerRoutes"] });
  };

  return (
    <div className="p-4">
      <Layout
        pageTitle="Routes & Departures"
        pageSubtitle="Manage intercity/interstate routes"
      >
        <div className="mb-4 flex justify-end">
          <button
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
            className="bg-gold-300 px-4 py-2 rounded"
          >
            Create Route
          </button>
        </div>
        <div className="overflow-x-auto rounded-[11px] bg-white">
          <table className="min-w-full">
            <thead>
              <tr className="w-full text-gray-600 text-sm leading-normal border-b">
                <th className="py-3 px-4 text-left whitespace-nowrap">Route</th>
                <th className="py-3 px-4 text-left whitespace-nowrap">Type</th>
                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Final Drop-off
                </th>
                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Status
                </th>
                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm font-light">
              {list.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-4 px-4 text-center text-gray-500"
                  >
                    No routes yet.
                  </td>
                </tr>
              )}
              {list.map((r) => (
                <tr
                  key={r.id}
                  className="border-b border-gray-200 hover:bg-gray-100"
                >
                  <td className="py-3 px-4 whitespace-nowrap">
                    {r.display_title ||
                      r.origin_state + " -> " + r.destination_state}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">{r.ride_type}</td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    {r.destination_city || "-"}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    {r.is_active ? "Active" : "Inactive"}
                  </td>
                  <td
                    className="py-3 px-4 whitespace-nowrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <NyscRowActions
                      title="Route actions"
                      actions={[
                        {
                          label: "Edit",
                          icon: Pencil,
                          onClick: () => {
                            setEditing(r);
                            setModalOpen(true);
                          },
                        },
                        {
                          label: r.is_active ? "Disable" : "Enable",
                          icon: r.is_active ? ToggleLeft : ToggleRight,
                          onClick: () => toggleRoute(r),
                        },
                        {
                          label: "Delete",
                          icon: Trash2,
                          danger: true,
                          onClick: () => removeRoute(r),
                        },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <PartnerRouteFormModal
          open={modalOpen}
          onOpenChange={setModalOpen}
          route={editing}
          onSaved={() => qc.invalidateQueries({ queryKey: ["partnerRoutes"] })}
        />
        <ConfirmModal
          open={Boolean(pendingDelete)}
          onOpenChange={(open) => !open && setPendingDelete(null)}
          title="Delete this route?"
          description={
            pendingDelete
              ? "This route will be deleted. Routes with bookings cannot be deleted."
              : ""
          }
          confirmLabel="Delete"
          onConfirm={confirmDelete}
        />
      </Layout>
    </div>
  );
};
export default PartnerRoutes;

