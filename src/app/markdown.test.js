import assert from "node:assert/strict";
import test from "node:test";
import { headingSlug, linkWiki } from "./markdown.js";

test("heading slugs preserve unicode and normalize punctuation", () => {
  assert.equal(headingSlug(" Привет, World! "), "привет-world");
  assert.equal(headingSlug("API / HTTP"), "api-http");
});

test("wiki links resolve course documents and anchors", () => {
  const course={documents:[{id:"guide",title:"Getting Started"}],document_links:{}};
  assert.equal(linkWiki("Read [[Getting Started#Setup]]",course),"Read [Getting Started#Setup](#workspace-doc/guide/Setup)");
});

test("wiki links preserve unknown targets and reject unsafe external links", () => {
  const course={documents:[],document_links:{External:"https://example.com/docs",Unsafe:"javascript:alert(1)"}};
  assert.equal(linkWiki("[[Missing]]",course),"[[Missing]]");
  assert.equal(linkWiki("[[External]]",course),"[External](https://example.com/docs)");
  assert.equal(linkWiki("[[Unsafe]]",course),"[[Unsafe]]");
});

test("focus-page markdown links are identified as timer popover targets", async () => {
  const { readRoute } = await import("./runtime.js");
  assert.equal(readRoute("#/ml-foundations/focus").page, "focus");
  assert.equal(readRoute("#/focus").course, "focus");
  assert.notEqual(readRoute("#/ml-foundations/lesson/intro").page, "focus");
});
