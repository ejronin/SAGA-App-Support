---
layout: default
title: SAGA Brand Book
permalink: /brand/
---
<nav class="jump" aria-label="Brand book sections"><a href="#idea">Idea</a><a href="#mark">Mark</a><a href="#app-icon">App icon</a><a href="#color">Color</a><a href="#type">Type</a><a href="#icons">Icons</a><a href="#sequence">Sequence and motion</a><a href="#illustration">Illustration</a><a href="#voice">Voice</a><a href="#platforms">Platforms</a><a href="#files">Files and rules</a></nav>
<div class="book">

<section class="band hero-build" id="idea">
  <div id="build"><img src="{{ '/assets/saga-logo-light.svg' | relative_url }}" alt="SAGA" width="304" height="100" style="width:100%;max-height:60vh"></div>
  <div class="split">
    <h1>The last piece makes the letter</h1>
    <div>
      <p>Every build tells a story. SAGA tells it one step at a time, and its name is built the same way. The piece that completes the S arrives last, and it stays magenta because it’s the one new part.</p>
      <div class="scr"><button type="button" class="btn plain" id="build-go">Build it again</button><input id="build-t" type="range" min="0" max="6" step="0.01" value="6" aria-label="Build progress"></div>
    </div>
  </div>
  <p class="note" style="margin-top:44px">Brand book, edition 2.0, One New Part. January 2027. SAGA stands for Shawn’s Assembly Guide Authoring. The public descriptor is Assembly Guide Authoring.</p>
</section>

<section class="band white" id="mark">
  <div class="split">
    <h2>Three parts, one way to fit</h2>
    <div>
      <p>The S is a base, a cap and a key. The key has a tongue at each end, and the other two parts are cut to receive it, so it reads as fitted even when nothing moves.</p>
      <p>The mark sits on a grid 64 wide and 100 tall. Strokes are 20 units and joints are 4. At 24 pixels tall and below, use the small version, where the joints open to 8.</p>
    </div>
  </div>
  {% include mark-frames.html %}
  <div class="tiles">
    <figure><div style="background:#D9DCD8"><img src="{{ '/assets/saga-logo-light.svg' | relative_url }}" alt="SAGA wordmark, ink with a magenta key" width="194" height="64"></div><figcaption>First choice, on primer or white</figcaption></figure>
    <figure><div style="background:#16181A"><img src="{{ '/assets/saga-logo.svg' | relative_url }}" alt="SAGA wordmark, white with a magenta key" width="194" height="64"></div><figcaption>On ink</figcaption></figure>
    <figure><div style="background:#eee"><img src="{{ '/assets/saga-logo-mono-light.svg' | relative_url }}" alt="SAGA wordmark in one color" width="194" height="64"></div><figcaption>One color, for engraving, stamps and single-ink print</figcaption></figure>
    <figure><div style="background:#eee"><img src="{{ '/assets/saga-symbol-light.svg' | relative_url }}" alt="SAGA mark alone" width="41" height="64"><img src="{{ '/assets/favicon.svg' | relative_url }}" alt="SAGA website icon" width="48" height="48"><img src="{{ '/assets/favicon.svg' | relative_url }}" alt="" width="16" height="16"></div><figcaption>The mark alone, and the website icon at 48 and 16 pixels</figcaption></figure>
  </div>
  <div class="quad">
    <div><h3>Give it room</h3><p>Keep a clear margin of one stroke, 20 units on the mark’s grid, on every side.</p></div>
    <div><h3>Keep it seated</h3><p>At rest the key is always home. It’s only out of place while the mark is being built, or where it shows a real state.</p></div>
    <div><h3>Leave the parts alone</h3><p>Don’t retype the letters, recolor single parts, close the joints, tilt, outline, shade or stretch the mark, or set it on a busy picture.</p></div>
    <div><h3>Where the wordmark goes</h3><p>The website, documents and brand material. App listings and application toolbars use the app icon below.</p></div>
  </div>
</section>

<section class="band" id="app-icon">
  <div class="split">
    <h2>The app icon shows the moment of assembly</h2>
    <div>
      <p>In a store or a toolbar the symbol has to explain itself without a name. It shows a block with one seat left and the last piece coming down into it. The piece has a tongue, and the seat has the matching pocket.</p>
      <p>It’s a picture of assembly, not a letter. Use it for app listings and the Fusion toolbar, and keep the wordmark for the website.</p>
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
      <p class="note">The listing icon has a frame, 3 px rounded corners and a transparent background outside them, drawn for 120 × 120 pixels. Toolbar icons have no frame. At 16 pixels the tongue and pocket are left out so the gap stays clear.</p>
      <p class="note" style="margin-top:0">Status: checked by us against Autodesk’s publisher icon guidelines and desktop submission guide: pictorial, framed, legible from 120 down to 16 pixels, no app or company name. Autodesk has not reviewed or approved it.</p>
    </div>
  </div>
</section>

<section class="band white" id="color">
  <div class="split">
    <h2>Magenta has one job</h2>
    <p>It marks the one thing that’s new or active: the part, the step, or the main action on a screen. If two things are magenta for different reasons, one of them is wrong. It’s never decoration.</p>
  </div>
  <div class="swatches">
    <div style="background:#fff"><b>White</b>#FFFFFF<br>Reading surface</div>
    <div style="background:#D9DCD8"><b>Primer</b>#D9DCD8<br>The bench everything sits on</div>
    <div style="background:#16181A;color:#fff"><b>Ink</b>#16181A<br>Placed parts and text</div>
    <div style="background:#E5007D;color:#fff"><b>Magenta</b>#E5007D<br>New or active</div>
  </div>
  <div class="quad">
    <div><h3>Contrast</h3><p>Ink on primer measures 12.9 to 1. White on magenta is 4.5 to 1. Magenta on primer is 3.3 to 1, so there it’s for shapes and never for small text.</p></div>
    <div><h3>Supporting values</h3><p>Ghost #8A908C outlines what comes next. Key surface #232628 is for device displays. Tint #FF8CC6 replaces magenta for icon key pieces on grey application panels, where magenta is too dark to see.</p></div>
  </div>
  <h3 style="margin-top:44px">Status keeps its own colors, always with a symbol or a word</h3>
  <ul class="status-row">
    <li><i style="background:#70D3A0">✓</i>Confirmed #70D3A0</li><li><i style="background:#E6B45C">!</i>Attention #E6B45C</li><li><i style="background:#FF8383">×</i>Failed #FF8383</li><li><i style="background:#232628;color:#fff">–</i>Offline, outlined</li>
  </ul>
  <p class="note">These are screen values. Print equivalents need a proof before use.</p>
</section>

<section class="band" id="type">
  <div class="spec">Step 1B.1</div>
  <div class="split" style="margin-top:36px">
    <h2>Letters you can’t misread</h2>
    <div>
      <p>Atkinson Hyperlegible Next was drawn for the Braille Institute to keep similar characters apart. A guide depends on telling 1 from l and 0 from O.</p>
      <p class="mono">DG-18&ensp;HW-05&ensp;0O 1lI 8B</p>
      <p>Use weight 600 for headings and labels and 400 for reading. Atkinson Hyperlegible Mono is for part numbers and code only. Write in sentence case, set lines of 45 to 75 characters, and go no smaller than 15 pixels on the web.</p>
      <p>Both families are under the SIL Open Font License, so they can ship with the site and the applications.</p>
    </div>
  </div>
</section>

<section class="band white" id="icons">
  <div class="split">
    <h2>Every icon has a key piece</h2>
    <div>
      <p>Each icon is built like the S: solid parts that are already there, and one piece that carries the meaning. They’re drawn on a 24-unit grid with filled shapes and square ends.</p>
      <p>Use ink and magenta on light surfaces, white and tint on grey ones, and plain white where a platform asks for a single color. Pair an icon with a word unless the host’s own habits make it obvious.</p>
    </div>
  </div>
  {% include icon-set.html %}
</section>

<section class="band dark" id="sequence">
  <div class="split">
    <h2>Placed, new, next</h2>
    <p>One language shows progress everywhere: solid for done, magenta for now, outline for what’s coming. Position and shape carry it too, so it never relies on color alone.</p>
  </div>
  <div class="seqdemo" data-sample>
    <div><p>Where you are in a guide</p><div class="seq" role="img" aria-label="Step 3 of 6"><i class="p"></i><i class="p"></i><i class="n"></i><i></i><i></i><i></i></div></div>
    <div><p>One part travels at a time, in a straight line, and settles without a bounce. It takes 480 milliseconds and eases out.</p><svg viewBox="-116 -165 232 240" role="img" aria-label="Parts of a sample assembly seating one at a time">{% include sample-step.svg %}</svg></div>
    <div><p>Nothing loops, and nothing moves just to attract attention. With reduced motion on, parts appear in place.</p><p style="margin-top:1em">On the home page only, the S folds into the app symbol as the visitor scrolls. Scrolling back unfolds it.</p><div><button type="button" class="btn plain">Place the next part</button></div></div>
  </div>
</section>

<section class="band white" id="illustration">
  <div class="split">
    <h2>Draw what the hands will do</h2>
    <div>
      <p>Illustrations are isometric, at 30 degrees, with flat shading and one line weight. Placed parts are white or grey. The part for this step is magenta and hovers just above where it belongs. Later parts are thin outlines, or left out.</p>
      <p>A caption states the action or the result. Mark drawn samples as illustrations, and never pass them off as SAGA output. Use real screenshots whole and unaltered when they teach something.</p>
      <p><strong>Customer guides belong to customers.</strong> Don’t place SAGA branding on the manuals people make.</p>
    </div>
  </div>
</section>

<section class="band" id="voice">
  <div class="split">
    <h2>Say the next thing to do</h2>
    <div>
      <p>SAGA sounds like a good guide reads: one thing at a time, in the order you’ll need it.</p>
      <ul class="rows">
        <li style="padding:16px 0"><strong>Start with the action.</strong>“Select Capture View”, not “The view can be captured by…”</li>
        <li style="padding:16px 0"><strong>Name things as the app does.</strong>Project, Parts, Steps, Check Project, PDF.</li>
        <li style="padding:16px 0"><strong>Be exact about what exists.</strong>A planned feature is always called planned. An illustration is always called an illustration.</li>
        <li style="padding:16px 0"><strong>When something fails, say what happened and how to recover.</strong></li>
      </ul>
      <p class="note">Brand line: Every build tells a story. Working line: Tell how it’s built, one step at a time.</p>
    </div>
  </div>
</section>

<section class="band white" id="platforms">
  <div class="split">
    <h2>One family, three native homes</h2>
    <p>The system is made to carry into the applications later. In each one, SAGA keeps its identity where the host leaves room, and the host’s own conventions win everywhere else. The applications and the manuals they produce haven’t changed in this edition.</p>
  </div>
  <div class="scroll" tabindex="0" role="region" aria-label="How the system carries to each platform">
  <table class="tbl">
    <thead><tr><td></td><th scope="col">Fusion</th><th scope="col">Blender</th><th scope="col">Stream Deck</th></tr></thead>
    <tbody>
      <tr><th scope="row">Typeface</th><td>Atkinson, packed with the HTML palette</td><td>Blender’s own in panels, Atkinson in viewport captions</td><td>Atkinson drawn into key and touch-strip artwork</td></tr>
      <tr><th scope="row">Magenta</th><td>Current step and one main action per tab</td><td>The new part in the viewport, tint in panel icons</td><td>A mode that’s on, and the current step</td></tr>
      <tr><th scope="row">Icons</th><td>Light and dark versions</td><td>Custom panel icons, with labels</td><td>Plain white in lists, two-part on keys</td></tr>
      <tr><th scope="row">Sequence</th><td>Tabs and step list</td><td>Viewport caption, with a native list in the panel</td><td>Touch strip</td></tr>
      <tr><th scope="row">Motion</th><td>Inside the palette, never in the model view</td><td>Viewport artwork only, panels stay still</td><td>Short frame sequences for real events, at most 10 updates a second</td></tr>
      <tr><th scope="row">Left native</th><td>Window, docking, Close button, selection color</td><td>Theme, font, selection color, undo</td><td>Form controls, alert and OK signals</td></tr>
    </tbody>
  </table>
  </div>
  <p class="note">A control may only show success after the host application confirms it. State meanings and action mappings for Stream Deck are in the <a href="{{ '/brand/streamdeck.html' | relative_url }}">Stream Deck standards</a> and <a href="{{ '/brand/streamdeck-registered.html' | relative_url }}">registered artwork</a>. Those chapters still show edition 1 drawings.</p>
</section>

<section class="band" id="files">
  <div class="split">
    <h2>Files and rules</h2>
    <dl class="facts">
      <div><dt>Wordmark</dt><dd><a href="{{ '/assets/saga-logo-light.svg' | relative_url }}">For light surfaces</a>, <a href="{{ '/assets/saga-logo.svg' | relative_url }}">for dark surfaces</a>, <a href="{{ '/assets/saga-logo-mono-light.svg' | relative_url }}">ink only</a>, <a href="{{ '/assets/saga-logo-mono-dark.svg' | relative_url }}">white only</a></dd></div>
      <div><dt>Mark</dt><dd><a href="{{ '/assets/saga-symbol-light.svg' | relative_url }}">For light surfaces</a>, <a href="{{ '/assets/saga-symbol.svg' | relative_url }}">for dark surfaces</a>, <a href="{{ '/assets/favicon.svg' | relative_url }}">website icon</a></dd></div>
      <div><dt>App icon</dt><dd>Listing: <a href="{{ '/assets/app-icon/saga-app-icon.svg' | relative_url }}">SVG</a>, <a href="{{ '/assets/app-icon/saga-app-icon-120.png' | relative_url }}">120 px</a>, <a href="{{ '/assets/app-icon/saga-app-icon-240.png' | relative_url }}">240 px</a>, <a href="{{ '/assets/app-icon/saga-app-icon-512.png' | relative_url }}">512 px</a>. Toolbar: <a href="{{ '/assets/app-icon/toolbar/32x32.svg' | relative_url }}">32</a>, <a href="{{ '/assets/app-icon/toolbar/32x32-dark.svg' | relative_url }}">32 dark</a>, <a href="{{ '/assets/app-icon/toolbar/16x16.svg' | relative_url }}">16</a>, <a href="{{ '/assets/app-icon/toolbar/16x16-dark.svg' | relative_url }}">16 dark</a></dd></div>
      <div><dt>Colors</dt><dd><a href="{{ '/assets/brand-palette-2.json' | relative_url }}">brand-palette-2.json</a></dd></div>
      <div><dt>Product names</dt><dd>SAGA is the only brand. Write SAGA for Fusion, SAGA for Blender and SAGA for Stream Deck. Other companies’ names say what SAGA works with, in plain text. Never use their logos without permission. Store naming rules come first in store listings.</dd></div>
      <div><dt>Masters</dt><dd>SVG files are the source. Export PNGs only where a target needs them, at the exact size.</dd></div>
      <div><dt>Influences</dt><dd>LEGO building instructions, Bartosz Ciechanowski’s interactive explanations, Experimental Jetset’s identity for the Whitney Museum, and Applied Design’s work with the Braille Institute. They informed the approach and have no connection with SAGA.</dd></div>
      <div><dt>Revisions</dt><dd>2.0, January 2027: One New Part replaces the Werkform identity. 1.0 and 1.1, December 2026: Werkform, kept in the repository history.</dd></div>
    </dl>
  </div>
</section>
</div>
