import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const swapped = Buffer.from(text).map(b=>26>(b|32)%97?b^32:b);
fs.writeFileSync("/output/" + name.replace(/in$/, "out"), swapped);
