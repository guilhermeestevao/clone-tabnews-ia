import { expect, test } from "vitest";

test("status retorna data e dados do banco", async () => {
  const res = await fetch("http://localhost:3100/api/v1/status");
  expect(res.status).toBe(200);

  const { updated_at, dependencies } = await res.json();
  expect(new Date(updated_at).toISOString()).toBe(updated_at);
  expect(dependencies.database.version).toBe("19.0");
  expect(dependencies.database.max_connections).toBe(100);
  expect(dependencies.database.opened_connections).toBe(1);
});
