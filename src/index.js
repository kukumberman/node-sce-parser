const Parser = require("./providers/Parser");

const parser = new Parser(require("../config/games.json"));

async function main() {
  await parser.fetchInventory();
  parser.match();
}

main();
