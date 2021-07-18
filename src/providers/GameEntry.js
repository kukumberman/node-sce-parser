
const types = {
  NORMAL: { value: "Normal", color: "#159205" },
  LAST_CARD: { value: "Last Card", color: "#771718" },
  EMPTY: { value: "Empty", color: "#0F58A7" },
  DISABLED: { value: "Disabled", color: "#333333" },
  NON_MARKETABLE: { value: "Non-Marketable", color: "#8650AC" },
}

class GameEntry {
  constructor(entry) {
    this.rowData = entry;
    this.appid = this.rowData[0][0];  // number
    this.name = this.rowData[0][1];   // string
    this.worth = this.rowData[1];     // number
    this.stock = this.rowData[2];     // number
    this.type = this.getType();       // string
  }

  getType() {
    if (this.isNonMarketable)   return types.NON_MARKETABLE.value
    else if (this.isEmpty)      return types.EMPTY.value
    else if (this.isLastCard)   return types.LAST_CARD.value
    else if (this.isNormal)     return types.NORMAL.value
    else if (this.isDisabled)   return types.DISABLED.value
  }

  toString() {
    return `${this.name}: ${this.appid} (${this.worth})`;
  }

  get isNonMarketable() {
    return this.rowData[0][4] === 0
  }

  get isEmpty() {
    return this.rowData[0][2] === 0 && this.rowData[0][3] === 1
  }

  get isLastCard() {
    return this.rowData[0][2] === 1
  }

  get isNormal() {
    return this.rowData[0][2] > 1
  }

  get isDisabled() {
    return this.rowData[0][3] === 0
  }
}

module.exports = { types, GameEntry }
