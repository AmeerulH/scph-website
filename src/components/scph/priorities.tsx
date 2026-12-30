"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ArrowRight } from "lucide-react";
import styles from "./coast.module.css";

type Priority = {
  id: string;
  title: string;
  description: string;
  image: string;
  blurDataURL?: string;
};

export function Priorities({
  items,
  href,
}: {
  items: Priority[];
  href: string;
}) {
  const [{ active, expanded, animate }, setSelection] = useState({
    active: 0,
    expanded: true,
    animate: false,
  });
  const group = useId();
  return (
    <div data-priority-motion={animate} className="grid items-start gap-7 md:grid-cols-2 lg:gap-20">
      <div data-coast-item className="relative aspect-[16/10] overflow-hidden rounded-md bg-scph-blue/5 md:aspect-[5/4]">
        {items.map((item, i) => (
          <Image
            key={item.id}
            src={item.image}
            fill
            alt=""
            sizes="(max-width: 767px) 88vw, (max-width: 1440px) 42vw, 600px"
            style={{ objectFit: "cover" }}
            placeholder={item.blurDataURL ? "blur" : undefined}
            blurDataURL={item.blurDataURL}
            className={`${styles.priorityImage} ${i === active ? "opacity-100" : "opacity-0"}`}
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
                  onClick={(event) =>
                    setSelection({ active: i, expanded: !open, animate: event.detail > 0 })
                  }
                  className="flex w-full cursor-pointer items-center gap-4 py-5 text-left font-heading text-lg leading-tight font-semibold tracking-tight text-scph-blue-dark hover:text-scph-dark-green focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-scph-blue lg:text-2xl"
                >
                  <span
                    aria-hidden="true"
                    className="font-sans text-sm font-medium text-scph-dark-green"
                  >
                    0{i + 1}
                  </span>
                  {item.title}
                  <Icon aria-hidden="true" className="ml-auto shrink-0" size={20} />
                </button>
              </h3>
              <div
                id={id}
                inert={!open}
                data-open={open}
                className={styles.priorityPanel}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="pb-6 leading-relaxed text-slate-600 sm:pl-9">
                    <p>{item.description}</p>
                    <Link
                      href={href}
                      className="mt-5 inline-flex items-center gap-3 font-semibold text-scph-dark-green hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-scph-blue"
                    >
                      {href === "/programmes" ? "View programmes" : "Learn more"}
                      <ArrowRight aria-hidden="true" size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
