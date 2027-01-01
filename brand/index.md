---
layout: default
title: SAGA Brand Guidelines
permalink: /brand/
---
<nav class="jump" aria-label="Brand guidelines sections"><a href="#idea">Overview</a><a href="#mark">Logo</a><a href="#app-icon">App icon</a><a href="#color">Color</a><a href="#type">Type</a><a href="#icons">Icons</a><a href="#sequence">Progress and motion</a><a href="#illustration">Illustration</a><a href="#voice">Writing</a><a href="#files">Downloads</a></nav>
<div class="book">

<section class="band hero-build" id="idea">
  <div id="build"><img src="{{ '/assets/saga-logo-light.svg' | relative_url }}" alt="SAGA" width="304" height="100" style="width:100%;max-height:60vh"></div>
  <div class="split">
    <h1>SAGA brand guidelines</h1>
    <div>
      <p>Use these guidelines when you write about SAGA, link to it or show its logo. They cover the logo, app icon, colors, type, icons and product names.</p>
      <div class="scr"><button type="button" class="btn plain" id="build-go">Play logo animation</button><input id="build-t" type="range" min="0" max="6" step="0.01" value="6" aria-label="Logo animation position"></div>
    </div>
  </div>
  <p class="note" style="margin-top:44px">SAGA stands for Shawn’s Assembly Guide Authoring. Download files are at the <a href="#files">end of this page</a>.</p>
</section>

<section class="band white" id="mark">
  <div class="split">
    <h2>Logo</h2>
    <div>
      <p>The logo is the word SAGA. The S has three parts: a base, a cap and a magenta key that locks them together.</p>
      <p>The S is 64 units wide and 100 tall, with 20-unit strokes and 4-unit gaps. At 24 pixels tall and below, use the small version, which has wider gaps.</p>
    </div>
  </div>
  {% include mark-frames.html %}
  <p class="cap">Base, cap, and the magenta key that seats last.</p>
  <div class="tiles">
    <figure><div style="background:#D9DCD8"><img src="{{ '/assets/saga-logo-light.svg' | relative_url }}" alt="SAGA wordmark, ink with a magenta key" width="194" height="64"></div><figcaption>Standard logo, for light backgrounds</figcaption></figure>
    <figure><div style="background:#16181A"><img src="{{ '/assets/saga-logo.svg' | relative_url }}" alt="SAGA wordmark, white with a magenta key" width="194" height="64"></div><figcaption>For dark backgrounds</figcaption></figure>
    <figure><div style="background:#eee"><img src="{{ '/assets/saga-logo-mono-light.svg' | relative_url }}" alt="SAGA wordmark in one color" width="194" height="64"></div><figcaption>One color, for engraving, stamps and single-ink print</figcaption></figure>
    <figure><div style="background:#eee"><img src="{{ '/assets/saga-symbol-light.svg' | relative_url }}" alt="SAGA mark alone" width="41" height="64"><img src="{{ '/assets/favicon.svg' | relative_url }}" alt="SAGA website icon" width="48" height="48"><img src="{{ '/assets/favicon.svg' | relative_url }}" alt="" width="16" height="16"></div><figcaption>The S on its own, and the website icon at 48 and 16 pixels</figcaption></figure>
  </div>
  <div class="quad">
    <div><h3>Clear space</h3><p>Leave at least one stroke width, 20 units, empty on every side.</p></div>
    <div><h3>Animation</h3><p>Parts may move while the logo is being built. Once it stops, the magenta key is always in place.</p></div>
    <div><h3>Don’t change it</h3><p>Don’t retype the letters, recolor single parts, close the gaps, tilt, outline, shade or stretch the logo, or place it on a busy picture.</p></div>
    <div><h3>Where to use it</h3><p>Use the logo on websites and in documents. Use the app icon in app listings and application toolbars.</p></div>
  </div>
</section>

<section class="band" id="app-icon">
  <div class="split">
    <h2>App icon</h2>
    <div>
      <p>The app icon is a block with one open corner and the last piece lowering into place. Use it in app listings and the Fusion toolbar.</p>
    </div>
  </div>
  <div class="appicon">
    <img src="{{ '/assets/app-icon/saga-app-icon.svg' | relative_url }}" alt="SAGA app icon: a magenta piece lowering into the open corner of a dark block" width="340" height="340">
    <div>
      <div class="sizes">
        <div style="background:#fff"><img src="{{ '/assets/app-icon/saga-app-icon-120.png' | relative_url }}" alt="App icon at 120 pixels" width="120" height="120"></div>
        <div style="background:#f0f0f0"><img src="{{ '/assets/app-icon/toolbar/32x32.svg' | relative_url }}" alt="Toolbar icon at 32 pixels, light theme" width="32" height="32"><img src="{{ '/assets/app-icon/toolbar/16x16.svg' | relative_url }}" alt="Toolbar icon at 16 pixels, light theme" width="16" height="16"></div>
        <div style="background:#3b424d"><img src="{{ '/assets/app-icon/toolbar/32x32-dark.svg' | relative_url }}" alt="Toolbar icon at 32 pixels, dark theme" width="32" height="32"><img src="{{ '/assets/app-icon/toolbar/16x16-dark.svg' | relative_url }}" alt="Toolbar icon at 16 pixels, dark theme" width="16" height="16"></div>
      </div>
      <p class="note">Use the framed icon at 120 × 120 pixels for listings. Use the unframed 32 and 16 pixel versions in toolbars, and pick the light or dark version to match the theme.</p>
    </div>
  </div>
</section>

<section class="band white" id="color">
  <div class="split">
    <h2>Color</h2>
    <p>Use magenta only for what’s new or active: the current part, the current step or the main button. Use the other colors for everything else.</p>
  </div>
  <div class="swatches">
    <div style="background:#fff"><b>White</b>#FFFFFF<br>Reading surface</div>
    <div style="background:#D9DCD8"><b>Primer</b>#D9DCD8<br>Page background</div>
    <div style="background:#16181A;color:#fff"><b>Ink</b>#16181A<br>Text and finished parts</div>
    <div style="background:#E5007D;color:#fff"><b>Magenta</b>#E5007D<br>New or active</div>
  </div>
  <div class="quad">
    <div><h3>Contrast</h3><p>Ink on primer measures 12.9 to 1. White on magenta is 4.5 to 1. Magenta on primer is 3.3 to 1, so use it there for shapes, not small text.</p></div>
    <div><h3>Supporting colors</h3><p>Use ghost #8A908C to outline upcoming parts and key surface #232628 on device displays. On grey application panels, use tint #FF8CC6 in icons instead of magenta.</p></div>
  </div>
  <h3 style="margin-top:44px">Status colors, always shown with a symbol or a word</h3>
  <ul class="status-row">
    <li><i style="background:#70D3A0">✓</i>Confirmed #70D3A0</li><li><i style="background:#E6B45C">!</i>Attention #E6B45C</li><li><i style="background:#FF8383">×</i>Failed #FF8383</li><li><i style="background:#232628;color:#fff">–</i>Offline, outlined</li>
  </ul>
  <p class="note">These are screen colors. Ask for a proof before printing.</p>
</section>

<section class="band" id="type">
  <div class="spec">Step 1B.1</div>
  <div class="split" style="margin-top:36px">
    <h2>Type</h2>
    <div>
      <p>Use Atkinson Hyperlegible Next on the website and in documents. Inside Fusion, Blender and Stream Deck, use the application’s own font wherever it sets one. Atkinson was designed for the Braille Institute so that similar characters, such as 1 and l or 0 and O, are easy to tell apart.</p>
      <p class="mono">DG-18&ensp;HW-05&ensp;0O 1lI 8B</p>
      <p>Use weight 600 for headings and labels and 400 for reading. Atkinson Hyperlegible Mono is for part numbers and code only. Write in sentence case, set lines of 45 to 75 characters, and go no smaller than 15 pixels on the web.</p>
      <p>Both fonts are free to use under the SIL Open Font License.</p>
    </div>
  </div>
</section>

<section class="band white" id="icons">
  <div class="split">
    <h2>Icons</h2>
    <div>
      <p>Icons have dark shapes, and a magenta piece where there’s an action or new part to show. Normal has none, so it stays dark. Icons are drawn on a 24-unit grid with filled shapes and square ends. Select one to open its SVG file.</p>
      <p>Use ink and magenta on light backgrounds, white and tint on grey ones, and plain white where only one color is allowed. Add a text label wherever there’s room.</p>
    </div>
  </div>
  {% include icon-set.html %}
</section>

<section class="band dark" id="sequence">
  <div class="split">
    <h2>Progress and motion</h2>
    <p>Show finished steps as solid, the current step in magenta and upcoming steps as outlines. Don’t rely on color alone.</p>
  </div>
  <div class="seqdemo" data-sample>
    <div><p>Progress bar for a six-step guide</p><div class="seq" role="img" aria-label="Step 3 of 6"><i class="p"></i><i class="p"></i><i class="n"></i><i></i><i></i><i></i></div></div>
    <div><p>Move one part at a time, in a straight line, for 480 milliseconds, easing out with no bounce.</p><svg viewBox="-116 -165 232 240" role="img" aria-label="Parts of a sample assembly seating one at a time">{% include sample-step.svg %}</svg></div>
    <div><p>Don’t loop animations. When reduced motion is turned on, show parts already in place.</p><div><button type="button" class="btn plain">Place the next part</button></div></div>
  </div>
</section>

<section class="band white" id="illustration">
  <div class="split">
    <h2>Illustration</h2>
    <div>
      <p>Draw assemblies in isometric view, at 30 degrees, with flat shading and one line weight. Show finished parts in white or grey, and the current part in magenta just above its position. Outline later parts or leave them out.</p>
      <p>Label drawn samples as illustrations. Use screenshots of SAGA unaltered.</p>
      <p><strong>Guides made with SAGA belong to the people who make them.</strong> They don’t need to carry SAGA branding.</p>
    </div>
  </div>
</section>

<section class="band" id="voice">
  <div class="split">
    <h2>Writing</h2>
    <div>
            <ul class="rows">
        <li style="padding:16px 0"><strong>Say who the guide is for.</strong>Put the builder in the copy: the person holding the parts, who needs to finish without you in the room.</li>
        <li style="padding:16px 0"><strong>Start with the action.</strong>Write “Select Capture View”, not “The view can be captured by…”</li>
        <li style="padding:16px 0"><strong>Use the names in the app.</strong>Project, Parts, Steps, Check Project, PDF.</li>
        <li style="padding:16px 0"><strong>Say what’s available.</strong>Call planned features planned, and label illustrations.</li>
        <li style="padding:16px 0"><strong>Explain errors.</strong>Say what happened, why, and what to do next.</li>
      </ul>
    </div>
  </div>
  <div class="quad">
    <div><h3>Marketing voice</h3><p>For the home page, product introductions and brand material.</p>
      <ul>
        <li>Give the builder’s result in the first sentence, then the tool’s action.</li>
        <li>Write short, declarative sentences with concrete nouns: part, step, key, build.</li>
        <li>Use at most one metaphor per page, and make it mechanical, not emotional.</li>
        <li>Leave out superlatives, and words such as effortless, stunning, powerful, unlock and journey.</li>
        <li>Write “planned” or “in development” for anything that isn’t released. Don’t promise dates or features.</li>
      </ul></div>
    <div><h3>Documentation voice</h3><p>For help pages, “How it works” steps and error messages.</p>
      <ul>
        <li>Use imperative verbs and the exact names in the app.</li>
        <li>Give one action per step, then the expected result.</li>
        <li>Keep the tone neutral, with no personality and no metaphor.</li>
        <li>State version and platform facts plainly: version 1.0.2, Windows only.</li>
      </ul></div>
    <div><h3>Tagline</h3><p>Use the tagline once per page, in the footer or closing section, never as the H1 on product pages. It’s the only place for the word “story”. Help pages don’t carry it.</p></div>
    <div><h3>Status words</h3>
      <dl class="facts">
        <div><dt>Available</dt><dd>Released. People can get it today.</dd></div>
        <div><dt>Planned</dt><dd>Intended, but not being built now. Use this for Blender and Stream Deck.</dd></div>
        <div><dt>In development</dt><dd>Being built now. Not released.</dd></div>
        <div><dt>Coming soon</dt><dd>Announced, not released, with no date given.</dd></div>
        <div><dt>Illustration</dt><dd>Drawn to explain. Not a picture of the product.</dd></div>
        <div><dt>Concept</dt><dd>A proposed design that may change.</dd></div>
      </dl>
      <p>On marketing pages, label real screenshots “Actual product capture”. Status badges are ink or outlined, never magenta.</p></div>
  </div>
</section>

<section class="band white" id="files">
  <div class="split">
    <h2>Downloads and names</h2>
    <dl class="facts">
      <div><dt>Logo</dt><dd><a href="{{ '/assets/saga-logo-light.svg' | relative_url }}">For light surfaces</a>, <a href="{{ '/assets/saga-logo.svg' | relative_url }}">for dark surfaces</a>, <a href="{{ '/assets/saga-logo-mono-light.svg' | relative_url }}">ink only</a>, <a href="{{ '/assets/saga-logo-mono-dark.svg' | relative_url }}">white only</a></dd></div>
      <div><dt>S symbol</dt><dd><a href="{{ '/assets/saga-symbol-light.svg' | relative_url }}">For light surfaces</a>, <a href="{{ '/assets/saga-symbol.svg' | relative_url }}">for dark surfaces</a>, <a href="{{ '/assets/favicon.svg' | relative_url }}">website icon</a></dd></div>
      <div><dt>App icon</dt><dd>Listing: <a href="{{ '/assets/app-icon/saga-app-icon.svg' | relative_url }}">SVG</a>, <a href="{{ '/assets/app-icon/saga-app-icon-120.png' | relative_url }}">120 px</a>, <a href="{{ '/assets/app-icon/saga-app-icon-240.png' | relative_url }}">240 px</a>, <a href="{{ '/assets/app-icon/saga-app-icon-512.png' | relative_url }}">512 px</a>. Toolbar: <a href="{{ '/assets/app-icon/toolbar/32x32.svg' | relative_url }}">32</a>, <a href="{{ '/assets/app-icon/toolbar/32x32-dark.svg' | relative_url }}">32 dark</a>, <a href="{{ '/assets/app-icon/toolbar/16x16.svg' | relative_url }}">16</a>, <a href="{{ '/assets/app-icon/toolbar/16x16-dark.svg' | relative_url }}">16 dark</a></dd></div>
      <div><dt>Colors</dt><dd><a href="{{ '/assets/brand-palette-2.json' | relative_url }}">brand-palette-2.json</a></dd></div>
      <div><dt>Product names</dt><dd>Write SAGA for Fusion, SAGA for Blender and SAGA for Stream Deck. Write other companies’ names in plain text, without their logos.</dd></div>
      <div><dt>Questions</dt><dd>Email <a href="mailto:sagaappsupport@gmail.com">sagaappsupport@gmail.com</a>.</dd></div>
    </dl>
  </div>
</section>
</div>
