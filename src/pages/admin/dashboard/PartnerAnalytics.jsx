import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getPartnersList,
  updatePartner,
  deletePartner,
  setPartnerActive,
} from "@/services/admin";
import { Layout } from "./components";
import PartnerInviteModal from "./components/PartnerInviteModal";
import PartnerEditModal from "./components/PartnerEditModal";
import ConfirmModal from "@/components/ui/confirm-modal";
import { vehicleTypeGroupLabels } from "@/vehicleGroups";
import { Pagination } from "./components/Pagination";

const PartnerAnalytics = () => {
  const { token } = useSelector((state) => state.user);
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);

  const [inviteOpen, setInviteOpen] = useState(false);
  const [editPartner, setEditPartner] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [toggleTarget, setToggleTarget] = useState(null);
  const [toggleOpen, setToggleOpen] = useState(false);
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["Partners", token, search, statusFilter, page, pageSize],
    queryFn: () =>
      getPartnersList(token, {
        search: search || undefined,
        status: statusFilter !== "all" ? statusFilter : undefined,
        page,
        page_size: pageSize,
      }),
    keepPreviousData: true,
    onError: (err) => setActionError(err.message),
  });

  const Partners = data?.partners || [];
  const pagination = data?.pagination || {};

  const handleUpdate = async (payload) => {
    setActionError("");
    setActionSuccess("");
    try {
      const res = await updatePartner(token, editPartner.id, payload);
      setActionSuccess(res.message || "Partner updated successfully.");
      queryClient.invalidateQueries({ queryKey: ["Partners"] });
    } catch (err) {
      setActionError(err.message || "Failed to update Partner.");
      throw err;
    }
  };

  const handleToggleActive = async (Partner) => {
    if (!Partner) return;
    setActionError("");
    setActionSuccess("");
    try {
      const res = await setPartnerActive(token, Partner.id, !Partner.is_active);
      setActionSuccess(res.message || "Partner status updated.");
      queryClient.invalidateQueries({ queryKey: ["Partners"] });
    } catch (err) {
      setActionError(err.message || "Failed to update status.");
      throw err;
    }
  };

  const handleDelete = async (Partner) => {
    if (!Partner) return;
    setActionError("");
    setActionSuccess("");
    try {
      const res = await deletePartner(token, Partner.id);
      setActionSuccess(res.message || "Partner deleted.");
      queryClient.invalidateQueries({ queryKey: ["Partners"] });
    } catch (err) {
      setActionError(err.message || "Failed to delete Partner.");
      throw err;
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleStatusChange = (e) => {
    setStatusFilter(e.target.value);
    setPage(1);
  };

  return (
    <div>
      <Layout
        pageTitle="Partner Analytics"
        pageSubtitle="Manage partner accounts and their access scope"
      >
        <main>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Search by name, alias or email..."
                className="h-9 w-full sm:w-64 rounded-md border border-input bg-transparent px-3 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
              <select
                value={statusFilter}
                onChange={handleStatusChange}
                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
              >
                <option value="all">All status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <button
              type="button"
              onClick={() => setInviteOpen(true)}
              className="h-9 rounded-md bg-black px-4 text-sm text-white shadow-sm hover:bg-gray-800"
            >
              Create Partner
            </button>
          </div>

          {actionError && (
            <div className="mb-3 rounded-md bg-red-50 p-3 text-sm text-red-700">{actionError}</div>
          )}
          {actionSuccess && (
            <div className="mb-3 rounded-md bg-green-50 p-3 text-sm text-green-700">{actionSuccess}</div>
          )}

          <div className="overflow-x-auto rounded-[11px] bg-white">
            <table className="min-w-full">
              <thead>
                <tr className="text-gray-500 uppercase text-[10px] leading-normal border-b border-gray-200">
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Alias</th>
                  <th className="py-3 px-4 text-left">Email</th>
                  <th className="py-3 px-4 text-left">Partner Types</th>
                  <th className="py-3 px-4 text-left">Scope</th>
                  <th className="py-3 px-4 text-left">Status</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              {isLoading && (
                <tbody>
                  <tr><td colSpan="7" className="py-6 text-center text-sm text-gray-400">Loading...</td></tr>
                </tbody>
              )}
              {!isLoading && isError && (
                <tbody>
                  <tr><td colSpan="7" className="py-6 text-center text-sm text-red-400">{error?.message || "Failed to load partners"}</td></tr>
                </tbody>
              )}
              {!isLoading && !isError && (
                <tbody className="text-gray-600 text-sm">
                  {Partners.length > 0 ? (
                    Partners.map((reg) => (
                      <tr key={reg.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-2 px-4">{reg.name || "—"}</td>
                        <td className="py-2 px-4">{reg.alias || "—"}</td>
                        <td className="py-2 px-4">{reg.email}</td>
                        <td className="py-2 px-4">
                          <div className="flex flex-wrap gap-1">
                            {(reg.partner_types || []).map((t) => (
                              <span key={t} className="rounded bg-purple-50 px-1.5 py-0.5 text-[10px] text-purple-700">{t}</span>
                            ))}
                            {!reg.partner_types?.length && <span className="text-[10px] text-gray-400">—</span>}
                          </div>
                        </td>
                        <td className="py-2 px-4">
                          <div className="flex flex-wrap gap-1">
                            {reg.allowed_pickup_states?.slice(0, 2).map((s) => (
                              <span key={s} className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] text-blue-700">{s}</span>
                            ))}
                            {reg.allowed_pickup_states?.length > 2 && (
                              <span className="text-[10px] text-gray-400">+{reg.allowed_pickup_states.length - 2}</span>
                            )}
                            {vehicleTypeGroupLabels(reg.allowed_vehicle_types).map((v) => (
                              <span key={v} className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] text-amber-700">{v}</span>
                            ))}
                            {!reg.allowed_pickup_states?.length && !reg.allowed_vehicle_types?.length && (
                              <span className="text-[10px] text-gray-400">Unrestricted</span>
                            )}
                          </div>
                        </td>
                        <td className="py-2 px-4">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${reg.is_active ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${reg.is_active ? "bg-green-500" : "bg-red-500"}`} />
                            {reg.is_active ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td className="py-2 px-4">
                          <div className="flex justify-end gap-2">
                            <button type="button" onClick={() => { setEditPartner(reg); setEditOpen(true); }} className="rounded border border-gray-200 px-2 py-1 text-[11px] text-gray-600 hover:bg-gray-50">Edit</button>
                            <button type="button" onClick={() => { setToggleTarget(reg); setToggleOpen(true); }} className="rounded border border-gray-200 px-2 py-1 text-[11px] text-gray-600 hover:bg-gray-50">{reg.is_active ? "Deactivate" : "Activate"}</button>
                            <button type="button" onClick={() => { setDeleteTarget(reg); setDeleteOpen(true); }} className="rounded border border-red-200 px-2 py-1 text-[11px] text-red-600 hover:bg-red-50">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="7" className="py-8 text-center text-sm text-gray-400">No partners found.</td></tr>
                  )}
                </tbody>
              )}
            </table>
          </div>

          {pagination && pagination.total > 0 && (
            <div className="mt-4">
              <Pagination
                total={pagination.total}
                per_page={Partners.length}
                totalPages={pagination.total_pages}
                currentPage={pagination.current_page}
                hasNextPage={pagination.next}
                hasPreviousPage={pagination.previous}
                nextPage={() => setPage((p) => p + 1)}
                previousPage={() => setPage((p) => Math.max(p - 1, 1))}
                goToPage={setPage}
              />
            </div>
          )}
        </main>
      </Layout>

      <PartnerInviteModal
        open={inviteOpen}
        onOpenChange={(next) => {
          setInviteOpen(next);
          if (!next) queryClient.invalidateQueries({ queryKey: ["Partners"] });
        }}
      />

      <PartnerEditModal
        open={editOpen}
        onOpenChange={setEditOpen}
        partner={editPartner}
        onSaved={handleUpdate}
      />

      <ConfirmModal
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete Partner"
        description={
          deleteTarget
            ? `Delete Partner "${deleteTarget.name || deleteTarget.email}"${
                deleteTarget.alias ? ` (${deleteTarget.alias})` : ""
              }? This action cannot be undone and the Partner will immediately lose dashboard access.`
            : ""
        }
        confirmLabel="Delete"
        loadingLabel="Deleting..."
        onConfirm={() => handleDelete(deleteTarget)}
      />

      <ConfirmModal
        open={toggleOpen}
        onOpenChange={setToggleOpen}
        title={toggleTarget?.is_active ? "Deactivate Partner" : "Activate Partner"}
        description={
          toggleTarget
            ? toggleTarget.is_active
              ? `Deactivate "${toggleTarget.name || toggleTarget.email}"? They will lose access to the Partner dashboard until reactivated.`
              : `Activate "${toggleTarget.name || toggleTarget.email}"? They will regain access to the Partner dashboard.`
            : ""
        }
        confirmLabel={toggleTarget?.is_active ? "Deactivate" : "Activate"}
        loadingLabel={toggleTarget?.is_active ? "Deactivating..." : "Activating..."}
        confirmVariant={toggleTarget?.is_active ? "destructive" : "default"}
        onConfirm={() => handleToggleActive(toggleTarget)}
      />
    </div>
  );
};

export default PartnerAnalytics;
