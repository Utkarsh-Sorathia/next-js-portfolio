"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Lock } from "lucide-react";
import GlassCard from "@/Components/v2/fx/GlassCard";

export default function AdminLogin() {
    const [secretKey, setSecretKey] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch("/api/admin/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ secretKey }),
            });

            if (res.status === 429) throw new Error("Too many attempts. Try again in 15 minutes.");
            if (!res.ok) throw new Error("Invalid secret key");

            router.push("/admin/logs");
            router.refresh();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="mx-auto flex min-h-[85vh] max-w-[84rem] items-center justify-center px-4 pb-16 pt-28 sm:px-6 lg:px-10">
            <GlassCard frost className="w-full max-w-md p-7 sm:p-10">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-ink text-canvas">
                    <Lock className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-7 font-mono text-xs uppercase tracking-[0.2em] text-muted">Admin</p>
                <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink">
                    Access <em className="font-serif font-normal normal-case italic text-highlight">required.</em>
                </h1>

                <form onSubmit={handleLogin} className="mt-8 space-y-5">
                    <label htmlFor="secretKey" className="block">
                        <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Secret key</span>
                        <span className="relative block">
                            <KeyRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                            <input
                                id="secretKey"
                                type="password"
                                value={secretKey}
                                onChange={(e) => setSecretKey(e.target.value)}
                                className="w-full rounded-2xl border border-glass-line bg-glass py-3.5 pl-11 pr-4 text-ink placeholder:text-muted/70 transition-colors focus:border-highlight focus:outline-none"
                                required
                                autoFocus
                                autoComplete="current-password"
                                placeholder="••••••••"
                            />
                        </span>
                    </label>

                    {error && (
                        <p role="alert" className="rounded-2xl border border-red-700/20 bg-red-700/10 px-4 py-3 text-sm font-medium text-red-800">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-full bg-accent py-4 font-bold text-on-accent shadow-[0_0_40px_-8px_var(--fx-glow)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                    >
                        {loading ? "Verifying…" : "Enter dashboard"}
                    </button>
                </form>

                <p className="mt-8 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Authorized access only</p>
            </GlassCard>
        </section>
    );
}
