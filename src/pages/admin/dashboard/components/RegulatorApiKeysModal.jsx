/* eslint-disable react/prop-types */
import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Check, Copy } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createRegulatorApiKey,
  getRegulatorApiKeys,
  revokeRegulatorApiKey,
} from "@/services/admin";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const formatDateTime = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString();
};

const RegulatorApiKeysModal = ({ open, onOpenChange, regulator }) => {
  const { token } = useSelector((state) => state.user);
  const queryClient = useQueryClient();
  const regulatorId = regulator?.id;

  const [name, setName] = useState("");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");
  const [newSecret, setNewSecret] = useState("");
  const [copied, setCopied] = useState(false);
  const [revokeKeyId, setRevokeKeyId] = useState(null);
  const [listError, setListError] = useState("");

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["regulator-api-keys", regulatorId],
    queryFn: async () => {
      try {
        const res = await getRegulatorApiKeys(token, regulatorId);
        setListError("");
        return res;
      } catch (err) {
        setListError(err.message || "Failed to fetch API keys.");
        throw err;
      }
    },
    enabled: Boolean(open && regulatorId && token),
  });

  const keys = data?.api_keys || [];

  const reset = useCallback(() => {
    setName("");
    setCreating(false);
    setCreateError("");
    setNewSecret("");
    setCopied(false);
    setRevokeKeyId(null);
    setListError("");
  }, []);

  useEffect(() => {
    if (!open) reset();
  }, [open, reset]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim() || creating) return;
    setCreating(true);
    setCreateError("");
    setCopied(false);
    try {
      const res = await createRegulatorApiKey(token, regulatorId, name.trim());
      setNewSecret(res.api_key || "");
      setName("");
      queryClient.invalidateQueries({ queryKey: ["regulator-api-keys", regulatorId] });
      await refetch();
    } catch (err) {
      setCreateError(err.message || "Failed to create API key.");
    } finally {
      setCreating(false);
    }
  };

  const handleCopy = async () => {
    if (!newSecret) return;
    try {
      await navigator.clipboard.writeText(newSecret);
    } catch (err) {
      const el = document.getElementById("regulator-new-api-key");
      if (el) {
        el.select();
        document.execCommand("copy");
      }
    }
    setCopied(true);
  };

  const handleRevoke = async (key) => {
    if (!key || revokeKeyId) return;
    setRevokeKeyId(key.id);
    setCreateError("");
    try {
      await revokeRegulatorApiKey(token, regulatorId, key.id);
      queryClient.invalidateQueries({ queryKey: ["regulator-api-keys", regulatorId] });
      await refetch();
    } catch (err) {
      setCreateError(err.message || "Failed to revoke API key.");
    } finally {
      setRevokeKeyId(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>API keys</DialogTitle>
          <DialogDescription>
            Issue integration keys for this regulator.
            Each key inherits the access scope.
            The secret is shown only once.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleCreate} className="flex items-end gap-2">
          <div className="flex-1 space-y-1.5">
            <label htmlFor="regulator-api-key-name" className="text-sm font-medium">
              Key name
            </label>
            <input
              id="regulator-api-key-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Lagos analytics sync"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm"
            />
          </div>
          <Button type="submit" disabled={creating || !name.trim()}>
            {creating ? "Issuing..." : "Issue key"}
          </Button>
        </form>

        {createError && <p className="text-sm text-red-500">{createError}</p>}

        {newSecret && (
          <div className="rounded-md bg-amber-50 p-3 text-sm text-amber-900">
            <p className="font-medium">Copy this key now - it will not be shown again.</p>
            <div className="mt-2 flex items-center gap-2">
              <input
                id="regulator-new-api-key"
                readOnly
                value={newSecret}
                onFocus={(e) => e.target.select()}
                className="h-9 flex-1 rounded-md border border-amber-200 bg-white px-3 font-mono text-xs text-gray-800"
              />
              <Button type="button" variant="outline" size="sm" onClick={handleCopy}>
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <h4 className="text-sm font-medium">Issued keys</h4>
          {isLoading ? (
            <p className="py-4 text-center text-sm text-gray-400">Loading keys...</p>
          ) : listError ? (
            <p className="py-4 text-center text-sm text-red-500">{listError}</p>
          ) : keys.length === 0 ? (
            <p className="rounded-md border border-dashed border-gray-200 py-4 text-center text-sm text-gray-400">
              No API keys issued yet.
            </p>
          ) : (
            <ul className="divide-y divide-gray-100 rounded-md border border-gray-200">
              {keys.map((key) => (
                <li key={key.id} className="flex items-center justify-between gap-3 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-gray-800">{key.name}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-gray-400">
                      ...{key.prefix}
                    </p>
                    <p className="mt-0.5 text-[11px] text-gray-400">
                      Issued {formatDateTime(key.created_at)}
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Last used {formatDateTime(key.last_used_at)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={
                        key.is_active
                          ? "inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-medium text-green-700"
                          : "inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-500"
                      }
                    >
                      {key.is_active ? "Active" : "Revoked"}
                    </span>
                    {key.is_active && (
                      <button
                        type="button"
                        onClick={() => handleRevoke(key)}
                        disabled={revokeKeyId === key.id}
                        className="rounded border border-red-200 px-2 py-1 text-[11px] text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        {revokeKeyId === key.id ? "Revoking..." : "Revoke"}
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default RegulatorApiKeysModal;
