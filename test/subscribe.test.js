import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { handle, resetLimits } from "../lib/subscribe.js";

beforeEach(resetLimits);
const good = { type: "join", email: "sara@example.com", agree: true, elapsed: 5000 };

async function post(body, { headers = {}, method = "POST", fail = false } = {}) {
  const sent = [];
  const response = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, end(text) { this.body = JSON.parse(text); } };
  const request = { method, body, headers: { "content-type": "application/json", host: "dima.test", origin: "https://dima.test", ...headers } };
  await handle(request, response, async (m) => { if (fail) throw new Error("down"); sent.push(m); });
  return { status: response.statusCode, body: response.body, sent };
}

test("a sign-up is emailed with the address and date", async () => {
  const r = await post(good);
  assert.equal(r.status, 200);
  assert.equal(r.sent[0].replyTo, "sara@example.com");
  assert.match(r.sent[0].text, /sent from the Dima landing page[\s\S]*Email: sara@example\.com[\s\S]*Date: /);
});

test("no consent, no email", async () => {
  const r = await post({ ...good, agree: false });
  assert.equal(r.status, 400);
  assert.equal(r.sent.length, 0);
});

test("header and markup injection are refused", async () => {
  for (const email of ["a@b.com\r\nBcc: x@y.com", "<script>@x.com", "a@b.com,c@d.com", "x".repeat(200) + "@a.com", { a: 1 }]) {
    const r = await post({ ...good, email });
    assert.equal(r.status, 400, JSON.stringify(email));
    assert.equal(r.sent.length, 0);
  }
});

test("the name and goals are cleaned", async () => {
  const r = await post({ type: "details", email: good.email, elapsed: 5000, name: "Sara\n<a href=http://evil>", goals: ["Sleep", "<b>"], news: "yes" });
  assert.match(r.sent[0].text, /First name: Sara a hrefhttpevil\nGoals: Sleep\nStory emails: no/);
});

test("other sites, other methods and other formats are refused", async () => {
  assert.equal((await post(good, { headers: { origin: "https://evil.test" } })).status, 403);
  assert.equal((await post(good, { method: "GET" })).status, 405);
  assert.equal((await post(good, { headers: { "content-type": "text/plain" } })).status, 415);
  assert.equal((await post({ ...good, pad: "x".repeat(3000) })).status, 400);
});

test("bots get a normal answer and nothing is sent", async () => {
  for (const extra of [{ website: "spam" }, { elapsed: 10 }]) {
    const r = await post({ ...good, ...extra });
    assert.equal(r.status, 200);
    assert.equal(r.sent.length, 0);
  }
});

test("one visitor cannot flood the mailbox", async () => {
  for (let i = 0; i < 5; i++) assert.equal((await post(good)).status, 200);
  assert.equal((await post(good)).status, 429);
});

test("a delivery problem is not reported as success", async () => {
  assert.equal((await post(good, { fail: true })).status, 502);
});
