"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const ROLES = ["Student", "Admin"] as const;
type Role = (typeof ROLES)[number];

const ACTIONS: { name: string; roles: Role[] }[] = [
  { name: "Browse events", roles: ["Student", "Admin"] },
  { name: "Register and pay", roles: ["Student"] },
  { name: "Manage events", roles: ["Admin"] },
  { name: "Manage users", roles: ["Admin"] },
];

export default function RoleSwitch() {
  const [role, setRole] = useState<Role>("Student");

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
      <div>
        <p className="max-w-md bg-[#ff4500] text-xl text-black md:text-2xl">
          Every account has a role, and the role decides what it can open. Switch roles to see the
          difference.
        </p>
        <div className="mt-7 inline-flex border-4 border-black bg-white shadow-[6px_6px_0_#000]">
          {ROLES.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === role}
              onClick={() => setRole(item)}
              className="comic-title relative min-h-14 px-6 pb-1 text-xl leading-none focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-black md:text-2xl"
            >
              {item === role && (
                <motion.span
                  layoutId="pratishtha-role"
                  className="absolute inset-0 bg-[#ffd600]"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                />
              )}
              <span className="relative">{item}</span>
            </button>
          ))}
        </div>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2">
        {ACTIONS.map((action, i) => {
          const allowed = action.roles.includes(role);
          return (
            <motion.li
              key={action.name}
              initial={false}
              animate={{ rotate: allowed ? (i % 2 ? 1.5 : -1.5) : 0, scale: allowed ? 1 : 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 14, delay: i * 0.05 }}
              className={`flex min-h-28 flex-col justify-between border-4 border-black p-5 transition-colors ${
                allowed ? "bg-white text-black shadow-[7px_7px_0_#000]" : "bg-[#2b1208] text-[#ffc9b3]"
              }`}
            >
              <span className="comic-title text-2xl leading-none md:text-3xl">{action.name}</span>
              <span className="flex items-center gap-2 text-lg">
                <i className={`fas ${allowed ? "fa-check" : "fa-lock"} text-base`} aria-hidden="true" />
                {allowed ? "Allowed" : "Locked"}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
