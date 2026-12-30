import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveScphRelatedWorkHref } from "../src/lib/scph-priority-related-work";
import { client } from "../src/sanity/client";
import {
  getScphPriorities,
  getScphPriority,
  resolveScphPriorities,
  scphPriorityHref,
} from "../src/sanity/scph-priorities";

type Row = Parameters<typeof resolveScphPriorities>[0][number];
const fixture = Array.from({ length: 6 }, (_, index): Row => ({
  _id: `test-${index}`,
  slot: index + 1,
  name: ` Fixture ${index} `,
  slug: `fixture-${index}`,
  summary: " Fixture summary ",
  body: null,
  iconSrc: "https://cdn.sanity.io/images/test-project/test-dataset/test-icon.png",
  iconAlt: null,
  iconCredit: " Fixture credit ",
}));

test("the complete set returns in slot order and preserves artwork credit", () => {
  const result = resolveScphPriorities([...fixture].reverse());
  assert.deepEqual(result.map((priority) => priority.slot), [1, 2, 3, 4, 5, 6]);
  assert.equal(result[0].name, "Fixture 0");
  assert.equal(result[0].summary, "Fixture summary");
  assert.equal(result[0].icon.credit, "Fixture credit");
  assert.equal(result[0].icon.alt, "");
  assert.equal(result[0].body, "");
  assert.equal(scphPriorityHref(result[0].slug), "/priorities/fixture-0");
});

test("missing and extra records preserve the legacy fallback", () => {
  assert.deepEqual(resolveScphPriorities([]), []);
  assert.deepEqual(resolveScphPriorities(fixture.slice(0, 5)), []);
  assert.deepEqual(resolveScphPriorities([...fixture, fixture[0]]), []);
});

test("an invalid or ambiguous slot, slug, name, summary or icon blocks the cutover", () => {
  for (const patch of [
    { slot: 2 },
    { slot: 1.5 },
    { slot: null },
    { slug: fixture[1].slug },
    { slug: "../research" },
    { slug: "fixture-0 " },
    { name: " " },
    { summary: null },
    { iconSrc: null },
    { iconSrc: "https://example.test/icon.png" },
  ]) {
    assert.deepEqual(resolveScphPriorities([{ ...fixture[0], ...patch }, ...fixture.slice(1)]), []);
  }
});

test("related work hides incomplete rows and adornments without blocking the priority", () => {
  const valid = {
    _key: "fixture-related",
    category: "event",
    title: " Fixture title ",
    description: " Fixture description ",
    href: " /events ",
    thumbnail: { src: fixture[0].iconSrc, alt: " Fixture alt ", credit: " Fixture credit " },
  };
  const [priority] = resolveScphPriorities([{
    ...fixture[0],
    relatedWork: [
      valid,
      { ...valid, _key: "fixture-publication", category: "publication", href: "https://example.test/publication", thumbnail: null },
      { ...valid, _key: "fixture-brief", category: "policyBrief", thumbnail: { ...valid.thumbnail, alt: " " } },
      { ...valid, _key: "fixture-wrong-category", category: "other" },
      { ...valid, _key: "fixture-blank-title", title: " " },
      { ...valid, _key: "fixture-missing-link", href: null },
      { ...valid, _key: "fixture-malformed-link", href: "//example.test" },
      null,
    ],
  }, ...fixture.slice(1)]);

  assert.deepEqual(priority.relatedWork.map(({ category }) => category), ["event", "publication", "policyBrief"]);
  assert.deepEqual(priority.relatedWork[0], {
    key: valid._key,
    category: "event",
    title: "Fixture title",
    description: "Fixture description",
    href: "/events",
    thumbnail: { src: fixture[0].iconSrc, alt: "Fixture alt", credit: "Fixture credit" },
  });
  assert.equal(priority.relatedWork[1].href, "https://example.test/publication");
  assert.equal(priority.relatedWork[2].thumbnail, undefined);
  assert.deepEqual(resolveScphPriorities(fixture)[0].relatedWork, []);
});

test("related links accept real on-site paths and HTTP(S) destinations", () => {
  for (const href of ["/", "/research#roadmap", "/events?year=2027", "https://example.test/brief.pdf", "http://example.test/"]) {
    assert.equal(resolveScphRelatedWorkHref(href), href);
  }
  for (const href of ["", "events", "//example.test", "/.//example.test", "/\\example.test", "https:///example.test", "https://user:pass@example.test", "https://", "javascript:alert(1)", "data:text/html,test", "https://exa\tmple.test", "/a\u0000b"]) {
    assert.equal(resolveScphRelatedWorkHref(href), undefined, JSON.stringify(href));
  }
});

test("public getters project related work only for a published priority detail", async (t) => {
  let rows = fixture;
  const fetchPriorityData = t.mock.method(
    client,
    "fetch",
    async (query: string, _params: { detailSlug: string | null }, options?: { perspective?: string }) => {
      assert.equal(options?.perspective, "published");
      assert.match(query, /slug\.current == \$detailSlug =>/);
      return rows;
    },
  );

  assert.equal((await getScphPriority("fixture-0"))?.id, fixture[0]._id);
  assert.equal(await getScphPriority("unknown"), undefined);
  rows = fixture.slice(0, 5);
  assert.deepEqual(await getScphPriorities(), []);
  assert.equal(await getScphPriority("fixture-0"), undefined);
  assert.deepEqual(fetchPriorityData.mock.calls.map(({ arguments: args }) => args[1]), [
    { detailSlug: "fixture-0" },
    { detailSlug: "unknown" },
    { detailSlug: null },
    { detailSlug: "fixture-0" },
  ]);
});
