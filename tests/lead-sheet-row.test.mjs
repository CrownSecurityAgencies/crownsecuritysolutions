import assert from "node:assert/strict";
import { test } from "node:test";
import { LEADS_HEADER } from "../src/lib/leadConfig.ts";
import { mapLeadSheetRow } from "../src/lib/leads/sheetRow.ts";

const data = {"utm_id": "synthetic-id", "Lead source": "Google search", "Referrer": "https://www.google.com/", "Landing page": "https://crownsecuritysolutions.com/"};

test("matches current 29-column layout and leaves alert blank", () => {
  const row = mapLeadSheetRow(LEADS_HEADER, data);
  assert.equal(row.length, 29);
  assert.deepEqual(row.slice(24), ["synthetic-id", "", "Google search", "https://www.google.com/", "https://crownsecuritysolutions.com/"]);
  assert.equal(row[16], "");
  assert.equal(row[17], "");
});

test("maps reordered and inserted columns", () => {
  const headers = ["New team field", "Lead source", "Alert sent", "Landing page", "", "Referrer", "utm_id"];
  assert.deepEqual(mapLeadSheetRow(headers, data), ["", "Google search", "", "https://crownsecuritysolutions.com/", "", "https://www.google.com/", "synthetic-id"]);
});

test("refuses missing or duplicate required headers", () => {
  assert.throws(() => mapLeadSheetRow(LEADS_HEADER.filter((h) => h !== "Lead source"), data), /Lead source/);
  assert.throws(() => mapLeadSheetRow([...LEADS_HEADER, "Alert sent"], data), /Alert sent/);
});
