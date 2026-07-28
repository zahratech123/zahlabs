const fs = require("fs");
const site1 = fs.readFileSync("site1.html", "utf8");
const site2 = fs.readFileSync("site2.html", "utf8");

console.log("=== SITE 1 SECTIONS & CONTENT DUMP ===");
// Let's print site 1 full readable text
const clean1 = site1.replace(/<style[\s\S]*?<\/style>/gi, '')
                    .replace(/<script[\s\S]*?<\/script>/gi, '')
                    .replace(/<[^>]+>/g, '\n')
                    .split('\n')
                    .map(s => s.trim())
                    .filter(s => s.length > 0);

fs.writeFileSync("site1_text.txt", clean1.join("\n"));

console.log("=== SITE 2 SECTIONS & CONTENT DUMP ===");
const clean2 = site2.replace(/<style[\s\S]*?<\/style>/gi, '')
                    .replace(/<script[\s\S]*?<\/script>/gi, '')
                    .replace(/<[^>]+>/g, '\n')
                    .split('\n')
                    .map(s => s.trim())
                    .filter(s => s.length > 0);

fs.writeFileSync("site2_text.txt", clean2.join("\n"));

console.log("Wrote site1_text.txt and site2_text.txt");
