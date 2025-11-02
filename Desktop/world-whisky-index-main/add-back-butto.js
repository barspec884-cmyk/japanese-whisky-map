// Amber Palette - World Whisky Index
// 全HTMLページに「Back to Index」ボタンを自動挿入するスクリプト
// 実行方法: node add-back-button.js
// 必要: npm install fs-extra glob cheerio

import fs from "fs-extra";
import { load } from "cheerio";
import glob from "glob";

const backButtonHTML = `
<footer style="text-align:center; margin-top:40px;">
  <a href="index.html" style="
    display:inline-block;
    background:#1b1917;
    color:#d7b274;
    border:1px solid #2e2a26;
    border-radius:12px;
    padding:8px 14px;
    text-decoration:none;
    font-weight:700;
    transition:.25s;">← Back to Index</a>
</footer>
`;

const files = glob.sync("*.html").filter(f => f !== "index.html");

for (const file of files) {
  const html = await fs.readFile(file, "utf8");
  const $ = load(html);

  // 既にBackボタンがある場合はスキップ
  if ($("footer a[href='index.html']").length > 0) {
    console.log(`? Skip (already has button): ${file}`);
    continue;
  }

  $("body").append(backButtonHTML);
  await fs.writeFile(file, $.html(), "utf8");
  console.log(`? Added Back button: ${file}`);
}

console.log("?? 全ページへの『Back to Index』ボタン追加完了！");
