const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("../app");

test("home page returns the demo message", async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));

  try {
    const response = await fetch(`http://localhost:${server.address().port}/`);
    const body = await response.text();
    assert.equal(response.status, 200);
    assert.match(body, /Hello from Node\.js CI\/CD Demo!/);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => error ? reject(error) : resolve())
    );
  }
});

test("health endpoint returns status ok", async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));

  try {
    const response = await fetch(`http://localhost:${server.address().port}/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: "ok" });
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => error ? reject(error) : resolve())
    );
  }
});
