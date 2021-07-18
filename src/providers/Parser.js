const axios = require("axios");
const chalk = require("chalk");

const { types, GameEntry } = require("./GameEntry");

const groupBy = (array, prop) => {
  return array.reduce((acc, i) => {
    const key = i[prop];
    acc.set(key, i);
    return acc;
  }, new Map());
}

class Parser {
  /**
   * 
   * @param {Array<{name: string, appid: number}>} games 
   */
  constructor(games) {
    this.games = groupBy(games, "appid");
    console.log(this.games);
  }

  getInventory() {
    return axios.get("https://www.steamcardexchange.net/api/request.php?GetInventory");
  }

  async fetchInventory() {
    const response = await this.getInventory();
    this.entries = response.data["data"].map(e => new GameEntry(e));
  }

  match() {
    const normal = this.getEntriesByType(types.NORMAL.value);
    const available = normal
      // .filter(entry => entry.appid in this.games)
      .filter(entry => this.games.has(entry.appid))
      .map(entry => entry.toString());

    console.log(available);
  }

  /**
   * 
   * @param {string} type 
   * @returns {Array<GameEntry>} filtered collection
   */
  getEntriesByType(type) {
    return this.entries.filter(e => e.type === type);
  }

  getInfo() {
    console.log(`Total: ${this.entries.length}`);
    Object.values(types).forEach(type => {
      const { value, color } = type;
      const length = this.getEntriesByType(value).length;
      console.log(chalk`${value}: {hex('${color}') ${length}}`);
    });
  }
}

module.exports = Parser;
