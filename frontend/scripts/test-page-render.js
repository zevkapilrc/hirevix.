const http = require('http');

http.get('http://localhost:3000/templates', res => {
  let html = '';
  res.on('data', d => html += d);
  res.on('end', () => {
    console.log('HTML length:', html.length);
    const regex = /<img[^>]+src="([^"]+)"/g;
    const srcs = [];
    let m;
    while ((m = regex.exec(html)) !== null) {
      srcs.push(m[1]);
    }
    console.log('Total img tags found:', srcs.length);
    console.log('Img srcs:', srcs);
  });
});
