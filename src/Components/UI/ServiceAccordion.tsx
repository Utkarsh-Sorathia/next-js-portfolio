"use client";

import React, { useState } from "react";
import { IServiceItem } from "@/interfaces";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import Image from "next/image";
import { cn } from "@/utils/cn";
import SnowCap from "@/Components/seasonal/christmas/SnowCap";

interface ServiceAccordionProps {
  items: IServiceItem[];
}

export const ServiceAccordion = ({ items }: ServiceAccordionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full flex flex-col gap-4 py-4 md:hidden">
      {items.map((item, idx) => (
        <div
          key={item.id}
          className={cn(
            "relative overflow-hidden rounded-[var(--borderRadius)] border transition-all duration-300",
            openIndex === idx
              ? "border-[var(--primaryColor)]/50 bg-white/[0.03]"
              : "border-white/10 bg-transparent hover:bg-white/[0.02]"
          )}
        >
          <SnowCap />
          {/* Header */}
          <button
            onClick={() => toggle(idx)}
            className="w-full flex items-center justify-between p-4 text-left focus:outline-none"
            aria-expanded={openIndex === idx}
            aria-controls={`service-panel-${idx}`}
            id={`service-header-${idx}`}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 shrink-0 rounded-lg bg-[var(--dialogColor)] border border-white/10 flex items-center justify-center p-2">
                <Image
                  src={item.icons[Math.floor(item.icons.length / 2)]} // Main central icon
                  alt=""
                  width={24}
                  height={24}
                  className="object-contain"
                  aria-hidden="true"
                />
              </div>
              <h3
                className={cn(
                  "text-lg font-semibold transition-colors duration-300 text-[var(--primaryColor)]"
                )}
              >
                {item.title}
              </h3>
            </div>
            <motion.div
              animate={{ rotate: openIndex === idx ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-[var(--textColorLight)] opacity-60"
            >
              <FiChevronDown size={20} aria-hidden="true" />
            </motion.div>
          </button>

          {/* Content */}
          <AnimatePresence initial={false}>
            {openIndex === idx && (
              <motion.div
                key="content"
                id={`service-panel-${idx}`}
                role="region"
                aria-labelledby={`service-header-${idx}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-6 pt-0">
                  <p className="text-sm leading-relaxed text-[var(--textColorLight)] opacity-90 text-justify border-l-2 border-[var(--primaryColor)]/30 pl-4">
                    {item.description}
                  </p>

                  {/* Icons row */}
                  <div className="flex flex-wrap gap-3 mt-6 pl-4" role="group" aria-label="Technologies used">
                    {item.icons.map((icon, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center p-1.5"
                      >
                        <Image
                          src={icon}
                          alt=""
                          width={20}
                          height={20}
                          className="object-contain opacity-80"
                          aria-hidden="true"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};
