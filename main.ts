const fs = await import("node:fs");
const [name] = fs.readdirSync("/input");
const input = fs.readFileSync(`/input/${name}`);
for (let index = 0; index < input.length; index++) {
  const lowered = input[index] | 32;
  if (lowered >= 97 && lowered <= 122) input[index] ^= 32;
}
fs.writeFileSync("/output/" + name.replace(".in", ".out"), input);
