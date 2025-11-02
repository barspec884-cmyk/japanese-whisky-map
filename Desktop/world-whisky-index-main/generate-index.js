// 実行方法: node generate-index.js
// 必要: npm install cheerio fs-extra glob

import fs from "fs-extra";
import { load } from "cheerio";
import glob from "glob";

const files = glob.sync("*.html").filter(f => f !== "index.html");
const index = [];

for (const file of files) {
  const html = await fs.readFile(file, "utf8");
  const $ = load(html);
  const title = $("title").text() || file;
  const text = $("body").text().replace(/\s+/g, " ").trim();
  index.push({
    title,
    url: file,
    content: text.slice(0, 2000)
  });
  console.log("Indexed:", file);
}

await fs.writeJson("search-index.json", index, { spaces: 2 });
console.log("✅ search-index.json 生成完了:", index.length, "件");
