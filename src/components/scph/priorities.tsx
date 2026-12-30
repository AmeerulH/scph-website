"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ArrowRight } from "lucide-react";

type Priority = {
  id: string;
  title: string;
  description: string;
  image: string;
};

export function Priorities({
  items,
  href,
}: {
  items: Priority[];
  href: string;
}) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const group = useId();
  return (
    <div className="grid items-center gap-7 md:grid-cols-2 lg:gap-20">
      <div data-coast-item className="relative aspect-[16/10] overflow-hidden rounded-md bg-scph-blue/5 md:aspect-[5/4]">
        {items.map((item, i) => (
          <Image
            key={item.id}
            src={item.image}
            fill
            alt=""
            sizes="(max-width: 767px) 88vw, (max-width: 1440px) 42vw, 600px"
            className={`object-cover motion-safe:transition-opacity motion-safe:duration-200 motion-safe:ease-(--ease-out-strong) ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <div className="wrap-anywhere divide-y divide-scph-dark-green/20 border-y border-scph-dark-green/20">
        {items.map((item, i) => {
          const open = expanded && i === active;
          const id = group + item.id;
          const Icon = open ? Minus : Plus;
          return (
            <div data-coast-item key={item.id}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={id}
                  onClick={() => {
                    setActive(i);
                    setExpanded(!open);
                  }}
                  className="flex w-full cursor-pointer items-center gap-4 py-5 text-left font-heading text-lg leading-tight font-semibold tracking-tight text-scph-blue-dark hover:text-scph-dark-green lg:text-2xl"
                >
                  <span
                    aria-hidden="true"
                    className="font-sans text-sm font-medium text-scph-dark-green"
                  >
                    0{i + 1}
                  </span>
                  {item.title}
                  <Icon className="ml-auto shrink-0" size={20} />
                </button>
              </h3>
              <div
                hidden={!open}
                id={id}
                className="pb-6 leading-relaxed text-slate-600 sm:pl-9"
              >
                <p>{item.description}</p>
                <Link
                  href={href}
                  className="mt-5 inline-flex items-center gap-3 font-semibold text-scph-dark-green hover:underline"
                >
                  {href === "/programmes" ? "View programmes" : "Learn more"}{" "}
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
