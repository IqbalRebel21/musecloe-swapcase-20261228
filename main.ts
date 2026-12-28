import fs from "node:fs";
const name = fs.readdirSync("/input")[0];
const input = fs.readFileSync("/input/" + name);
const output = input.map((byte) =>
  (byte | 32) >= 97 && (byte | 32) <= 122 ? byte ^ 32 : byte
);
fs.writeFileSync("/output/" + name.replace(".in", ".out"), output);
