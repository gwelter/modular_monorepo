import { renderTokensCss } from "../src/css";

await Bun.write(new URL("../tokens.css", import.meta.url), renderTokensCss());
console.log("tokens.css updated");
