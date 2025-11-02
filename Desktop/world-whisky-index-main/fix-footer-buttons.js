// JavaScript Documentimport fs from "fs-extra";
import { load } from "cheerio";
import glob from "glob";

const footerHTML = `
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
  let html = await fs.readFile(file, "utf8");
  const $ = load(html);
  $("[include-html]").remove();
  $("footer").remove();
  $("body").append(footerHTML);
  await fs.writeFile(file, $.html(), "utf8");
  console.log(`✅ Updated footer: ${file}`);
}

console.log("🎯 全ページの『Back to Index』フッター統一完了！");
