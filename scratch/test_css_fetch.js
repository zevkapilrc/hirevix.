const http = require("http");

function testUrl(urlPath) {
  return new Promise((resolve) => {
    http.get(`http://localhost:3000${urlPath}`, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => {
        resolve({
          path: urlPath,
          statusCode: res.statusCode,
          contentType: res.headers["content-type"],
          length: data.length,
          preview: data.slice(0, 150),
        });
      });
    }).on("error", (e) => resolve({ path: urlPath, error: e.message }));
  });
}

async function run() {
  console.log(await testUrl("/_next/static/css/app/layout.css"));
  console.log(await testUrl("/_next/static/css/app/layout.css?v=1792344460233"));
}

run();
