import { expect, test } from "vitest";

const url = (path) => "http://localhost:3100" + path;

test("home retorna 200 e mostra Em construção", async () => {
  const res = await fetch(url("/"));
  expect(res.status).toBe(200);
  expect(await res.text()).toContain("Em construção");
});

test("endereço inexistente retorna 404", async () => {
  const res = await fetch(url("/nao-existe"));
  expect(res.status).toBe(404);
});
