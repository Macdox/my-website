"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Node = { id: string; name: string; detail: string; tools: [name: string, role: string][] };

const CLIENTS: Node[] = [
  {
    id: "passenger",
    name: "Passenger app",
    detail: "Where riders book, set preferences and follow their pool.",
    tools: [
      ["Flutter", "One codebase for Android and iOS"],
      ["Dart", "Handles live updates without blocking the screen"],
    ],
  },
  {
    id: "driver",
    name: "Driver app",
    detail: "Where drivers go online, answer requests and work through the stops.",
    tools: [
      ["Flutter", "Shares UI components with the passenger app"],
      ["Dart", "Shares the app logic too"],
    ],
  },
  {
    id: "admin",
    name: "Admin dashboard",
    detail: "Where the team monitors bookings, pools and verification.",
    tools: [
      ["React", "Reusable, interactive management screens"],
      ["TypeScript", "Catches type errors before release"],
    ],
  },
];

const BACKEND: Node = {
  id: "backend",
  name: "Backend and real-time",
  detail: "Runs the pooling and fare logic, and connects every app to the data.",
  tools: [
    ["Node.js", "Runs the business logic"],
    ["Express.js", "REST API, validation and role-based access"],
    ["Socket.IO", "Live pool, driver and ride updates"],
    ["Prisma", "Typed database queries and migrations"],
  ],
};

const SERVICES: Node[] = [
  {
    id: "routing",
    name: "Routing and geo",
    detail: "Compares journeys on real roads, not straight lines. Live traffic is not included.",
    tools: [
      ["OpenStreetMap", "Open map data for roads and places"],
      ["OSRM", "Route shape, distance and estimated time"],
    ],
  },
  {
    id: "data",
    name: "Database and cache",
    detail: "Keeps permanent records separate from fast-changing state.",
    tools: [
      ["PostgreSQL", "Source of truth for bookings, pools and fares"],
      ["PostGIS", "Shortlists nearby bookings and drivers"],
      ["Redis", "Temporary driver locations and cached data"],
    ],
  },
  {
    id: "web3",
    name: "Web3 proof layer",
    detail: "Stores proofs only. Personal data and ride records stay off-chain.",
    tools: [
      ["Solidity", "Smart contract for attestations and hashes"],
      ["Hardhat", "Compiles, tests and deploys the contract"],
      ["ethers.js", "Connects the backend to the contract"],
    ],
  },
];

const X = [50, 150, 250];

function Connectors({ nodes, active, flip }: { nodes: Node[]; active: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 300 48"
      preserveAspectRatio="none"
      className={`h-12 w-full ${flip ? "-scale-y-100" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      {nodes.map((node, i) => {
        const on = active === node.id || active === "backend";
        const d = `M${X[i]} 0 V24 H150 V48`;
        return (
          <g key={node.id}>
            <path d={d} stroke="#3a4a86" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            {on && (
              <path
                d={d}
                stroke="#b6ff3c"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
                className="ta-flow"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function StackMap() {
  const [active, setActive] = useState<Node>(BACKEND);

  const renderNode = (node: Node) => {
    const on = active.id === node.id;
    return (
      <button
        key={node.id}
        type="button"
        aria-pressed={on}
        onClick={() => setActive(node)}
        onMouseEnter={() => setActive(node)}
        onFocus={() => setActive(node)}
        className={`ta-display mx-1 min-h-20 rounded-lg px-2 py-4 text-sm leading-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mx-3 sm:text-xl ${
          on ? "bg-[#b6ff3c] text-[#0b1433]" : "bg-[#18244f] text-white"
        }`}
      >
        {node.name}
      </button>
    );
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <div className="grid grid-cols-3">{CLIENTS.map(renderNode)}</div>
        <Connectors nodes={CLIENTS} active={active.id} />
        <div className="mx-auto grid w-4/5 sm:w-3/5">{renderNode(BACKEND)}</div>
        <Connectors nodes={SERVICES} active={active.id} flip />
        <div className="grid grid-cols-3">{SERVICES.map(renderNode)}</div>
      </div>
      <div className="min-h-[25rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.16 }}
          >
            <h3 className="ta-display text-3xl">{active.name}</h3>
            <p className="mt-2 max-w-md text-[#c3cce8]">{active.detail}</p>
            <dl className="mt-5">
              {active.tools.map(([name, role]) => (
                <div key={name} className="border-t border-[#3a4a86] py-2.5">
                  <dt className="font-semibold text-[#b6ff3c]">{name}</dt>
                  <dd className="text-sm text-[#dbe1f5]">{role}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
