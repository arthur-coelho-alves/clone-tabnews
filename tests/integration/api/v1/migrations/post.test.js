import database from "infra/database.js";
beforeAll(clearDatabase);

async function clearDatabase() {
  await database.query("drop schema public cascade; create schema public;");
}

test("Post to /api/v1/migrations should return 200", async () => {
  // Arrange, é onde eu preparo o "Palco", nada do que é testado é usado aqui

  const url = "http://localhost:3000/api/v1/migrations";
  // Act, é onde eu disparo a ação que quero executar
  // O método fetch, naturalmente usa um método get, por isso temos que especificar o método que vamos usar nele.
  const response1 = await fetch(url, { method: "POST" });
  const responseBody = await response1.json();

  // Assert, é aqui que eu confiro se meu resultado foi correto.
  expect(response1.status).toBe(201);
  expect(Array.isArray(responseBody)).toBe(true);
  expect(responseBody.length).toBeGreaterThan(0);

  const response2 = await fetch(url, { method: "POST" });
  const responseBody2 = await response2.json();

  // Assert, é aqui que eu confiro se meu resultado foi correto.
  expect(response2.status).toBe(200);
  expect(Array.isArray(responseBody2)).toBe(true);
  expect(responseBody2.length).toBe(0);
});
