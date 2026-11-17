const fs = require('fs');
const path = require('path');

async function testAllHttpUrls() {
  const previewDir = path.join(process.cwd(), 'frontend', 'public', 'templates', 'previews');
  const files = fs.readdirSync(previewDir).filter(f => f.endsWith('.svg'));

  console.log(`Testing HTTP response for ${files.length} SVGs on http://localhost:3000...`);
  let errors = [];

  for (const file of files) {
    const url = `http://localhost:3000/templates/previews/${file}`;
    try {
      const res = await fetch(url);
      const contentType = res.headers.get('content-type');
      if (res.status !== 200) {
        console.log(`❌ ${file} -> Status: ${res.status}`);
        errors.push({ file, error: `Status ${res.status}` });
      } else if (!contentType || !contentType.includes('svg') && !contentType.includes('xml') && !contentType.includes('octet-stream')) {
        console.log(`⚠️ ${file} -> Content-Type: ${contentType}`);
      }
      const text = await res.text();
      if (!text.includes('<svg') || !text.includes('</svg>')) {
        console.log(`❌ ${file} -> Invalid SVG content!`);
        errors.push({ file, error: 'Invalid SVG content' });
      }
    } catch (e) {
      console.log(`❌ ${file} -> Fetch error: ${e.message}`);
      errors.push({ file, error: e.message });
    }
  }

  console.log(`\nFinished testing. Total errors: ${errors.length}`);
}

testAllHttpUrls();
