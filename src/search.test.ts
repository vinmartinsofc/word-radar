// @vitest-environment jsdom
import { expect, test } from "vitest";
import { findMatches } from "./search";

const find = (html: string, term: string) => {
  document.body.innerHTML = html;
  return findMatches(document.body, term, () => true).map(String);
};

test("counts every occurrence", () => {
  expect(find("<p>cat Cat</p><div>CAT</div>", "cat")).toEqual(["cat", "Cat", "CAT"]);
});

test("ignores accents in both directions", () => {
  expect(find("<p>você voce</p>", "voce")).toEqual(["você", "voce"]);
  expect(find("<p>voce</p>", "você")).toEqual(["voce"]);
});

test("keeps offsets for decomposed accents", () => {
  expect(find("<p>a voce\u0302 b</p>", "voce")).toEqual(["voce\u0302"]);
});
