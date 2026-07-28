const fs = require("fs");
const site1 = fs.readFileSync("site1.html", "utf8");
const site2 = fs.readFileSync("site2.html", "utf8");

function extractData(html, name) {
  console.log(`\n=================== ${name} ===================`);
  // extract links
  const hrefs = [];
  const hrefRegex = /href=["']([^"']+)["']/gi;
  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    if (!hrefs.includes(match[1])) hrefs.push(match[1]);
  }
  console.log("HREFS:", hrefs);

  // extract images
  const imgs = [];
  const imgRegex = /src=["']([^"']+)["']/gi;
  while ((match = imgRegex.exec(html)) !== null) {
    if (!imgs.includes(match[1])) imgs.push(match[1]);
  }
  console.log("IMGS:", imgs);
}

extractData(site1, "SITE 1 (zahralabssite)");
extractData(site2, "SITE 2 (zaacheivelabssite)");
