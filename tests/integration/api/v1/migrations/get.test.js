import database from "infra/database.js";
beforeAll(clearDatabase);

async function clearDatabase() {
  await database.query("drop schema public cascade; create schema public;");
}
test("GET to /api/v1/migrations should return 200", async () => {
  // Arrange, é onde eu preparo o "Palco", nada do que é testado é usado aqui
  const url = "http://localhost:3000/api/v1/migrations";
  // Act, é onde eu disparo a ação que quero executar
  const response = await fetch(url);
  const responseBody = await response.json();

  // Assert, é aqui que eu confiro se meu resultado foi correto.
  expect(response.status).toBe(200);
  expect(Array.isArray(responseBody)).toBe(true);
  expect(responseBody.length).toBeGreaterThan(0);
});
