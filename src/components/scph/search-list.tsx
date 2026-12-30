"use client";

import { useRef, useState } from "react";
import type { ArticleCardItem } from "@/components/sections/article-card-grid";
import { ArticleList } from "./article-list";

type SearchProps =
  | { kind: "articles"; items: ArticleCardItem[]; readLabel: string }
  | { kind: "workshops"; items: { key: string; title: string }[] };

const field =
  "min-w-0 rounded-md border border-slate-400 bg-white px-4 py-3 text-scph-blue-dark placeholder:text-slate-600 focus-visible:outline-2 focus-visible:outline-scph-dark-green";

export function SearchList(props: SearchProps) {
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const topics =
    props.kind === "articles"
      ? Array.from(new Set(props.items.map((item) => item.tag))).sort()
      : [];
  const term = query.trim().toLowerCase();
  const matches = (item: { title: string; tag?: string }) =>
    (!topic || item.tag === topic) &&
    [item.title, item.tag].some((value) => value?.toLowerCase().includes(term));
  const resultCount = props.items.filter(matches).length;
  const prompt =
    props.kind === "articles" ? "Search titles or topics" : "Search workshops";
  return (
    <>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <input
          ref={search}
          type="search"
          aria-label={prompt}
          placeholder={prompt}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className={`${field} flex-1`}
        />
        {topics.length > 1 && (
          <select
            aria-label="Filter by topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className={`${field} sm:max-w-1/2`}
          >
            <option value="">All topics</option>
            {topics.map((tag) => (
              <option key={tag}>{tag}</option>
            ))}
          </select>
        )}
      </div>
      <p role="status" className={resultCount ? "sr-only" : "py-4"}>
        {resultCount
          ? `${resultCount} of ${props.items.length} ${props.kind}`
          : "No matches found."}
      </p>
      {!resultCount ? (
        <button
          type="button"
          className="py-3 font-medium text-scph-dark-green underline"
          onClick={() => {
            search.current?.focus();
            setQuery("");
            setTopic("");
          }}
        >
          Clear filters
        </button>
      ) : props.kind === "articles" ? (
        <ArticleList
          items={props.items.filter(matches)}
          readLabel={props.readLabel}
        />
      ) : (
        <ul className="divide-y divide-scph-dark-green/20 text-scph-blue-dark">
          {props.items.filter(matches).map((item) => (
            <li className="py-3" key={item.key}>
              {item.title}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
