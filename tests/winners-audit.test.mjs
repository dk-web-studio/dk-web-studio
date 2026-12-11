import { test } from "node:test";
import assert from "node:assert/strict";
import { auditExcerpt, rules, samples } from "../app/demos/winners-toolkit/audit.ts";

test("cleans a dangling separator and blank line without changing the award", () => {
  assert.deepEqual(auditExcerpt(samples[0].excerpt), {
    text: "<h4>Gold</h4><br><br>Δείγμα περιγραφής.",
    changes: [rules.pipe, rules.spacing],
  });
});

test("keeps a meaningful pipe and converts an internal CRLF paragraph break", () => {
  const input = '<h4 class="award">Gold | Design</h4>\r\nFirst.\r\n \r\nSecond.';
  assert.deepEqual(auditExcerpt(input), {
    text: '<h4 class="award">Gold | Design</h4>\r\nFirst.<br><br>Second.',
    changes: [rules.spacing],
  });
});

test("preserves existing breaks and only changes a dangling pipe", () => {
  assert.deepEqual(auditExcerpt("<h4>Gold | </h4>\n\n<br><br>Already spaced."), {
    text: "<h4>Gold</h4>\n\n<br><br>Already spaced.",
    changes: [rules.pipe],
  });
});

test("does not rewrite arbitrary text and is idempotent on all demo samples", () => {
  assert.deepEqual(auditExcerpt("Silver |\n\nDescription"), { text: "Silver |\n\nDescription", changes: [] });
  assert.equal(samples.filter(({ excerpt }) => auditExcerpt(excerpt).changes.length).length, 3);
  for (const { excerpt } of samples) {
    const { text } = auditExcerpt(excerpt);
    assert.deepEqual(auditExcerpt(text), { text, changes: [] });
  }
});
