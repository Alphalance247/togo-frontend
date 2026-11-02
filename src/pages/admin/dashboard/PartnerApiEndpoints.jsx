import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { Layout } from "./components";
import { getMyIntegration } from "@/services/partner";

const PartnerApiEndpoints = () => {
  const { token } = useSelector((state) => state.user);
  const [openEndpoint, setOpenEndpoint] = useState(null);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["myIntegration", token],
    queryFn: () => getMyIntegration(token),
    enabled: Boolean(token),
  });

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">API Endpoints</h1>
          <p className="text-sm text-muted-foreground">
            Available endpoints for your API key, with documentation.
          </p>
        </div>
        <section className="rounded-lg border p-4 space-y-3">
          <h2 className="text-sm font-semibold">Using your key</h2>
          <p className="text-sm text-muted-foreground">
            Send your key in the <code className="font-mono">X-API-Key</code>{" "}
            header of every request. All responses are limited to your access
            scope above.
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {(data?.endpoints || []).map((ep) => (
              <li key={ep.path} className="rounded-md border p-2">
                <button
                  type="button"
                  className="flex w-full items-center justify-between text-left"
                  onClick={() =>
                    setOpenEndpoint((prev) => (prev === ep.path ? null : ep.path))
                  }
                >
                  <span>
                    <code>{ep.path}</code> — {ep.name} ({ep.method})
                  </span>
                  <span>{openEndpoint === ep.path ? "−" : "+"}</span>
                </button>
                {openEndpoint === ep.path ? (
                  <div className="mt-2 space-y-1 text-xs">
                    <p>{ep.documentation}</p>
                    {ep.payload ? <p><strong>Payload:</strong> {ep.payload}</p> : null}
                    {ep.response ? <p><strong>Response:</strong> {ep.response}</p> : null}
                  </div>
                ) : null}
              </li>
            ))}
            <p className="text-xs text-muted-foreground py-2">
            Store the key securely (e.g. a secrets vault) — never in frontend
            code or a public repo. A <code>401</code> means the key was revoked or
            your account deactivated; generate a new key if needed.
          </p>
          </ul>
          {isLoading ? <p className="text-sm text-muted-foreground">Loading…</p> : null}
          {isError ? <p className="text-sm text-destructive">Could not load endpoints.</p> : null}
        </section>
      </div>
    </Layout>
  );
};

export default PartnerApiEndpoints;
