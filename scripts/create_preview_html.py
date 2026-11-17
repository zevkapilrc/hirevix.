import os

html_content = '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Hirevix New Logo Brand Identity Verification</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #F3EFE3;
      color: #29232A;
      margin: 0;
      padding: 40px;
    }
    h1, h2, h3 { margin: 0 0 16px; font-weight: 700; }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 24px;
      margin-bottom: 40px;
    }
    .card {
      background: #FFFFFF;
      border: 1px solid rgba(0,0,0,0.08);
      border-radius: 16px;
      padding: 24px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.04);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
    }
    .card.dark {
      background: #2B1D26;
      color: #FFFFFF;
      border-color: rgba(255,255,255,0.1);
    }
    .card.slate {
      background: #2A2C2B;
      color: #FFFFFF;
    }
    .card.burgundy {
      background: #4B0414;
      color: #FFFFFF;
    }
    .preview-box {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 140px;
      width: 100%;
    }
    .lockup {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .scale-row {
      display: flex;
      align-items: center;
      gap: 24px;
      margin-top: 16px;
    }
  </style>
</head>
<body>
  <h1>Hirevix New Brand Identity Vectorization Verification</h1>
  <p>Comparing raw uploaded pixels vs high-precision vectors across multiple light and dark contexts.</p>

  <h2>1. Primary Faceted Logo Mark</h2>
  <div class="grid">
    <div class="card">
      <h3>Uploaded Crop (Raw Master)</h3>
      <div class="preview-box">
        <img src="crop_primary_mark.png" style="width: 120px; height: auto;" />
      </div>
      <p style="font-size: 13px; color: #666;">Original uploaded crop from brand guidelines</p>
    </div>

    <div class="card">
      <h3>New Vector Faceted Mark (Light Canvas)</h3>
      <div class="preview-box">
        <img src="test_faceted_mark.svg" style="width: 120px; height: 120px;" />
      </div>
      <p style="font-size: 13px; color: #666;">Two-facet SVG (#4B0414 & #7F2738)</p>
    </div>

    <div class="card dark">
      <h3>New Vector Faceted Mark (Dark Canvas)</h3>
      <div class="preview-box">
        <img src="test_faceted_mark.svg" style="width: 120px; height: 120px;" />
      </div>
      <p style="font-size: 13px; opacity: 0.8;">Two-facet SVG on luxury dark background</p>
    </div>
  </div>

  <h2>2. Wordmark (HIREVIX)</h2>
  <div class="grid">
    <div class="card">
      <h3>Uploaded Wordmark (Raw Master)</h3>
      <div class="preview-box">
        <img src="crop_wordmark.png" style="max-width: 280px; height: auto;" />
      </div>
    </div>

    <div class="card">
      <h3>New Vector Wordmark (Charcoal Burgundy)</h3>
      <div class="preview-box">
        <img src="test_wordmark.svg" style="max-width: 280px; height: auto;" />
      </div>
      <p style="font-size: 13px; color: #666;">Vector HIREVIX (#2E1C19)</p>
    </div>

    <div class="card dark">
      <h3>Vector Wordmark (White on Dark)</h3>
      <div class="preview-box">
        <div style="filter: brightness(0) invert(1);">
          <img src="test_wordmark.svg" style="max-width: 280px; height: auto;" />
        </div>
      </div>
      <p style="font-size: 13px; opacity: 0.8;">Inverted white wordmark</p>
    </div>
  </div>

  <h2>3. Complete Primary Brand Lockup</h2>
  <div class="grid">
    <div class="card" style="grid-column: span 2;">
      <h3>Full Primary Lockup on Ivory Canvas</h3>
      <div class="preview-box">
        <div class="lockup">
          <img src="test_faceted_mark.svg" style="width: 48px; height: 48px;" />
          <img src="test_wordmark.svg" style="height: 28px; width: auto;" />
        </div>
      </div>
    </div>

    <div class="card dark">
      <h3>Full Primary Lockup on Dark Canvas</h3>
      <div class="preview-box">
        <div class="lockup">
          <img src="test_faceted_mark.svg" style="width: 48px; height: 48px;" />
          <div style="filter: brightness(0) invert(1);">
            <img src="test_wordmark.svg" style="height: 28px; width: auto;" />
          </div>
        </div>
      </div>
    </div>
  </div>

  <h2>4. App Icon & Small Favicon Previews</h2>
  <div class="grid">
    <div class="card">
      <h3>Mobile App Icon (Burgundy Rounded Square)</h3>
      <div class="preview-box">
        <img src="test_icon.svg" style="width: 100px; height: 100px; border-radius: 22px; box-shadow: 0 8px 24px rgba(75, 4, 20, 0.25);" />
      </div>
    </div>

    <div class="card">
      <h3>Micro-Scales (16px, 24px, 32px, 48px, 64px)</h3>
      <div class="preview-box">
        <div class="scale-row">
          <img src="test_icon.svg" style="width: 16px; height: 16px;" />
          <img src="test_icon.svg" style="width: 24px; height: 24px;" />
          <img src="test_icon.svg" style="width: 32px; height: 32px;" />
          <img src="test_icon.svg" style="width: 48px; height: 48px;" />
          <img src="test_icon.svg" style="width: 64px; height: 64px;" />
        </div>
      </div>
    </div>
  </div>
</body>
</html>
'''

with open('scratch/logo_inspect/preview_comparison.html', 'w', encoding='utf-8') as f:
    f.write(html_content)
print('Saved scratch/logo_inspect/preview_comparison.html')
