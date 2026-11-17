const http = require("http");

http.get("http://localhost:3000/_next/static/css/app/layout.css?v=1792344460233", (res) => {
  let data = "";
  res.on("data", (chunk) => (data += chunk));
  res.on("end", () => {
    console.log("CSS STATUS:", res.statusCode);
    console.log("CSS LENGTH:", data.length);
    console.log("CSS PREVIEW (first 500 chars):\n", data.slice(0, 500));
    console.log("\nCSS HAS TAILWIND UTILITIES? (e.g. .flex, .hidden, bg-[#650015]):", {
      hasFlex: data.includes(".flex"),
      hasHidden: data.includes(".hidden"),
      hasWine: data.includes("#650015"),
      hasGrid: data.includes(".grid"),
      hasTokens: data.includes("--wine-900"),
    });
  });
}).on("error", (e) => {
  console.error("HTTP error:", e.message);
});
