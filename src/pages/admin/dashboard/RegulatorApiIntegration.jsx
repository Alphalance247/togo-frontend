import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { Copy, Check, Eye, EyeOff } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Layout } from "./components";
import {
  getMyIntegration,
  createMyApiKey,
  revealMyApiKey,
} from "@/services/regulator";

const formatDateTime = (value) => {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleString();
};

const scopeLabel = (value) => {
  if (!value || value === "ALL") return "All";
  if (Array.isArray(value)) return value.length ? value.join(", ") : "All";
  return value;
};

const RegulatorApiIntegration = () => {
  const { token } = useSelector((state) => state.user);
  const queryClient = useQueryClient();

  // The key is always hidden in the input; it is only ever shown after the
  // password gate is passed (see toggleReveal / submitPassword).
  const [revealed, setRevealed] = useState(false);
  const [secret, setSecret] = useState("");
  const [copied, setCopied] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [revealError, setRevealError] = useState("");
  const [revealing, setRevealing] = useState(false);
  const [pendingCopy, setPendingCopy] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [actionError, setActionError] = useState("");
  const [success, setSuccess] = useState("");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["myIntegration", token],
    queryFn: () => getMyIntegration(token),
    enabled: Boolean(token),
  });

  const activeKey =
    data?.api_keys?.find((k) => k.is_active) || data?.api_keys?.[0] || null;

  const maskedValue = activeKey
    ? `tgr_${activeKey.prefix}_${"•".repeat(24)}`
    : "";
  const displayValue = revealed && secret ? secret : maskedValue;

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: ["myIntegration", token] });

  const doCopy = async (text) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const el = document.getElementById("my-api-key");
        if (el) {
          el.focus();
          el.select();
          document.execCommand("copy");
        }
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setActionError("Could not copy. Please select the key and copy manually.");
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    setActionError("");
    setSuccess("");
    // Discard any previously revealed secret so the key stays hidden until the
    // password gate is passed again.
    setSecret("");
    setRevealed(false);
    try {
      const res = await createMyApiKey(token);
      setSuccess(
        res?.message ||
          "API key generated. Click the eye icon and confirm your password to view it."
      );
      refresh();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setGenerating(false);
    }
  };

  const toggleReveal = () => {
    if (revealed) {
      setRevealed(false);
      return;
    }
    if (secret) {
      setRevealed(true);
      return;
    }
    setRevealError("");
    setPasswordOpen(true);
  };

  const handleCopy = () => {
    if (secret) {
      doCopy(secret);
      return;
    }
    setPendingCopy(true);
    setRevealError("");
    setPasswordOpen(true);
  };

  const submitPassword = async (e) => {
    e.preventDefault();
    setRevealing(true);
    setRevealError("");
    try {
      const res = await revealMyApiKey(token, activeKey.id, password);
      setSecret(res.api_key);
      setRevealed(true);
      if (pendingCopy) {
        await doCopy(res.api_key);
        setPendingCopy(false);
      }
      setPasswordOpen(false);
      setPassword("");
    } catch (err) {
      setRevealError(err.message);
    } finally {
      setRevealing(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">API Integration</h1>
          <p className="text-sm text-muted-foreground">
            Manage the API key your systems use to pull data within your access
            scope.
          </p>
        </div>

        {actionError ? (
          <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {actionError}
          </p>
        ) : null}

        {success ? (
          <p className="rounded-md bg-emerald-500/10 px-3 py-2 text-sm text-emerald-600">
            {success}
          </p>
        ) : null}

        <section className="rounded-lg border p-4 space-y-2">
          <h2 className="text-sm font-semibold">Your access scope</h2>
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : isError ? (
            <p className="text-sm text-destructive">
              Could not load your profile. Please refresh.
            </p>
          ) : (
            <dl className="grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Organisation</dt>
                <dd>
                  {data?.organisation?.name}
                  {data?.organisation?.alias
                    ? ` (${data.organisation.alias})`
                    : ""}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Email</dt>
                <dd>{data?.email}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Vehicle types</dt>
                <dd>{scopeLabel(data?.access_scope?.allowed_vehicle_types)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Pickup states</dt>
                <dd>{scopeLabel(data?.access_scope?.allowed_pickup_states)}</dd>
              </div>
            </dl>
          )}
        </section>

        <section className="rounded-lg border p-4 space-y-3">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold">API Key</h2>
            <p className="text-sm text-muted-foreground">
              This key stays hidden. Click the eye icon and confirm your password
              to reveal it. Generating a new key replaces the current one.
            </p>
          </div>

          {activeKey ? (
            <div className="flex items-end gap-2">
              <div className="flex-1 space-y-1.5">
                <label htmlFor="my-api-key" className="text-sm font-medium">
                  API Key
                </label>
                <input
                  id="my-api-key"
                  type="text"
                  readOnly
                  value={displayValue}
                  placeholder="No API key yet — generate one below"
                  className="flex h-9 w-full rounded-md border border-input bg-muted px-3 py-2 font-mono text-sm shadow-sm"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-9 w-9"
                onClick={toggleReveal}
                title={revealed ? "Hide key" : "Reveal key"}
              >
                {revealed ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-9 w-9"
                onClick={handleCopy}
                title="Copy key"
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          ) : null}

          <div className="flex items-center gap-2">
            <Button type="button" onClick={handleGenerate} disabled={generating}>
              {generating ? "Generating..." : "Generate key"}
            </Button>
            {activeKey ? (
              <span className="text-xs text-muted-foreground">
                Issued {formatDateTime(activeKey.created_at)} · last used{" "}
                {formatDateTime(activeKey.last_used_at)}
              </span>
            ) : null}
          </div>
        </section>

        <section className="rounded-lg border p-4 space-y-3">
          <h2 className="text-sm font-semibold">Using your key</h2>
          <p className="text-sm text-muted-foreground">
            Send your key in the <code className="font-mono">X-API-Key</code>{" "}
            header of every request. All responses are limited to your access
            scope above.
          </p>
          <pre className="overflow-x-auto rounded-md bg-muted p-3 text-xs">
{`curl -H "X-API-Key: <your-key>" \\
  https://<host>/api/v1/regulator-api/me/`}
          </pre>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>
              <code>/regulator-api/me/</code> — your identity and effective scope
            </li>
            <li>
              <code>/regulator-api/analytics/</code> — scoped analytics summary
            </li>
            <li>
              <code>/regulator-api/bookings/</code> — scoped bookings
              (<code>?page&amp;page_size&amp;status&amp;state&amp;vehicle_type</code>
              )
            </li>
            <li>
              <code>/regulator-api/revenue/</code> — scoped revenue
              (<code>?start_date&amp;end_date</code>)
            </li>
            <li>
              <code>/regulator-api/transactions/</code> — scoped transactions
              (<code>?search&amp;start_date&amp;end_date</code>)
            </li>
          </ul>
          <p className="text-xs text-muted-foreground">
            Store the key securely (e.g. a secrets vault) — never in frontend
            code or a public repo. A <code>401</code> means the key was revoked or
            your account deactivated; generate a new key if needed.
          </p>
        </section>
      </div>

      <Dialog open={passwordOpen} onOpenChange={setPasswordOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm your password</DialogTitle>
            <DialogDescription>
              Enter your account password to reveal your API key.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submitPassword} className="space-y-3">
            <div className="space-y-1.5">
              <label htmlFor="reveal-password" className="text-sm font-medium">
                Password
              </label>
              <input
                id="reveal-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your account password"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm"
              />
            </div>
            {revealError ? (
              <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {revealError}
              </p>
            ) : null}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setPasswordOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={revealing || !password}>
                {revealing ? "Verifying..." : "Reveal key"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default RegulatorApiIntegration;

