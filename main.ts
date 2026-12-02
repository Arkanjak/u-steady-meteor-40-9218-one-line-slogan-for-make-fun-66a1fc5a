import { writeFileSync } from "node:fs";
import { join } from "node:path";

const slogan = "make.fun: agents build it, bounties pay for it, fun ships it.";

writeFileSync(join(import.meta.dirname, "entry.txt"), slogan + "\n");
console.log(slogan);
