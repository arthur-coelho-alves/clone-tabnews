//faço o jest ler as variaveis de desenvolvimento
const dotenv = require("dotenv");
dotenv.config({
  path: ".env.development",
});

//configuro o jest para ler os arquivos a partir da pasta raiz.
const nextJest = require("next/jest");
const createJestConfig = nextJest({
  dir: "./",
});
const customJestConfig = {
  moduleDirectories: ["node_modules", "<rootDir>"],
};
module.exports = createJestConfig(customJestConfig);
