"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ORIGINAL_FARE = "240";
const canonical = (fare: string) =>
  JSON.stringify({ event: "ride_completed", fare, pool: "demo-pool", riders: 2 });

async function sha256(text: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export default function ProofCheck() {
  const [fare, setFare] = useState(ORIGINAL_FARE);
  const [committed, setCommitted] = useState("");
  const [current, setCurrent] = useState("");
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let stale = false;
    // Web Crypto only exists on https and localhost.
    Promise.resolve()
      .then(() => Promise.all([sha256(canonical(ORIGINAL_FARE)), sha256(canonical(fare))]))
      .then(([original, recalculated]) => {
        if (stale) return;
        setCommitted(original);
        setCurrent(recalculated);
      })
      .catch(() => !stale && setUnavailable(true));
    return () => {
      stale = true;
    };
  }, [fare]);

  const matches = committed === current;

  return (
    <div className="grid gap-8 rounded-xl bg-[#0b1433] p-6 text-white md:grid-cols-[1fr_1.4fr] md:gap-12 md:p-10">
      <div>
        <h3 className="ta-display text-2xl md:text-3xl">Try to change a finished ride</h3>
        <p className="mt-3 text-[#c3cce8]">
          Edit the fare in this sample record. Its hash changes too, so it no longer matches the one
          that was committed.
        </p>
        <label className="mt-6 block text-sm font-semibold" htmlFor="proof-fare">
          Total fare (₹)
        </label>
        <div className="mt-2 flex gap-3">
          <input
            id="proof-fare"
            inputMode="numeric"
            maxLength={5}
            value={fare}
            onChange={(e) => setFare(e.target.value.replace(/\D/g, ""))}
            className="ta-display h-14 w-32 rounded-lg border border-[#7588d8] bg-transparent px-4 text-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b6ff3c]"
          />
          {fare !== ORIGINAL_FARE && (
            <button
              type="button"
              onClick={() => setFare(ORIGINAL_FARE)}
              className="rounded-lg border border-[#3a4a86] px-4 font-medium hover:border-[#b6ff3c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b6ff3c]"
            >
              Restore
            </button>
          )}
        </div>
      </div>

      {unavailable ? (
        <p className="self-center text-[#c3cce8]">
          This check needs a secure (https) connection to run in your browser.
        </p>
      ) : (
        <div className="min-w-0">
          <dl className="space-y-5">
            {[
              { name: "Committed hash", value: committed, tone: "text-[#b6ff3c]" },
              {
                name: "Hash of the record now",
                value: current,
                tone: matches ? "text-[#b6ff3c]" : "text-white",
              },
            ].map((row) => (
              <div key={row.name}>
                <dt className="text-sm font-semibold text-[#a9b4d6]">{row.name}</dt>
                <dd className={`mt-1 min-h-12 break-all font-mono text-sm leading-6 ${row.tone}`}>
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
          <motion.p
            key={String(matches)}
            aria-live="polite"
            initial={{ scale: 0.9, rotate: matches ? 0 : -3 }}
            animate={{ scale: 1, rotate: matches ? 0 : -1 }}
            transition={{ type: "spring", stiffness: 320, damping: 14 }}
            className={`mt-6 w-fit rounded-lg px-5 py-3 font-semibold text-[#0b1433] ${
              matches ? "bg-[#b6ff3c]" : "bg-white"
            }`}
          >
            {matches ? "Match. The record is unchanged." : "No match. This record was changed."}
          </motion.p>
        </div>
      )}
    </div>
  );
}
