const http = require("http");

http.get("http://localhost:3000/", (res) => {
  let data = "";
  res.on("data", (chunk) => (data += chunk));
  res.on("end", () => {
    console.log("STATUS:", res.statusCode);
    const cssLinks = data.match(/<link[^>]+rel="stylesheet"[^>]*>/gi) || [];
    console.log("CSS LINKS:", cssLinks);
    const head = data.slice(0, data.indexOf("</head>"));
    console.log("HEAD SNIPPET:\n", head.slice(0, 1500));
  });
}).on("error", (e) => {
  console.error("HTTP error:", e.message);
});
