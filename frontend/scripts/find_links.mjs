import fs from 'fs';

async function check() {
  const res = await fetch('https://enhancv.com');
  const html = await res.text();
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
  console.log('Unique company links:');
  const filtered = Array.from(new Set(hrefs.filter(h => 
    h.includes('about') || h.includes('contact') || h.includes('team') || h.includes('story') || h.includes('press') || h.includes('jobs') || h.includes('career')
  )));
  console.log(filtered);

  // Check what actual study posts exist under /blog/
  const blogRes = await fetch('https://enhancv.com/blog/');
  const blogHtml = await blogRes.text();
  const blogLinks = [...blogHtml.matchAll(/href="(\/blog\/[^"]+)"/g)].map(m => m[1]);
  console.log('Blog article links sample:');
  console.log(Array.from(new Set(blogLinks)).slice(0, 8));
}

check();

