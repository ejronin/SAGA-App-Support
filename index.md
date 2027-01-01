---
layout: default
title: SAGA
---
{% assign fusion = site.data.platforms.fusion %}
{% assign blender = site.data.platforms.blender %}
<section class="stage" data-stage>
  <svg viewBox="-112 -142 224 212" role="img" aria-label="Sample assembly with the drive gear coming down into the bearing">{% include sample-step.svg %}</svg>
  <div class="say">
    <h1>Create assembly guides from your 3D models</h1>
    <p class="lead">SAGA is an add-in for Autodesk Fusion. Capture each step from your model, add instructions and markup, and publish a PDF guide with a parts list.</p>
    <div class="acts" style="margin:0 0 28px"><a class="btn" href="{{ fusion.purchase_url }}">Start free trial</a><a href="{{ '/fusion/#price' | relative_url }}">{{ fusion.price | escape }}, one-time purchase</a></div>
    <div class="card" aria-live="polite">
      <h2 id="st-t">Seat the drive gear</h2>
      <p id="st-d">Shaft up. It should turn freely before you go on.</p>
      <div><span id="st-n">1 × Drive gear</span><span class="mono" id="st-c">DG-18</span></div>
    </div>
  </div>
</section>
<div class="scrub" role="group" aria-label="Sample guide steps">
  <button type="button" data-step class="done">1 Base plate</button>
  <button type="button" data-step class="done">2 Bearing</button>
  <button type="button" data-step aria-current="step">3 Drive gear</button>
  <button type="button" data-step>4 Cover</button>
  <button type="button" data-step>5 M5 × 28 screw</button>
  <button type="button" data-step>6 Knob</button>
</div>

<section class="fold" data-fold>
  <div class="fold-pin">
    <svg class="fold-art" role="img" aria-label="The S in SAGA folds into a block with one open seat, and the magenta piece lowers in last"></svg>
    <div class="fold-still">{% include wordmark.svg %}<img src="{{ '/assets/app-icon/saga-assembly-symbol.svg' | relative_url }}" width="120" height="120" alt="The SAGA assembly symbol: a block with its last piece lowering into place"></div>
    <h2>Show every step, from first part to finished build</h2>
  </div>
</section>

<section class="band white">
  <h2>Capture, mark up, publish</h2>
  <div class="pair">
    <figure>
      <div class="crop"><img src="{{ '/assets/fusion_user_guide/publication_images/13_markup_combined_example.png' | relative_url }}" width="725" height="958" alt="A captured Fusion view in SAGA with a label, alignment guides, a part callout and a marker"></div>
      <figcaption>Arrange the model in Fusion and capture the view. Add arrows, alignment lines, labels and callouts linked to your parts list.</figcaption>
    </figure>
    <figure>
      <div class="sheet">
        <div><b>3</b><h3>Seat the drive gear</h3><p>Shaft up. It should turn freely before you go on.</p><p class="mono">1 × DG-18</p></div>
        <svg viewBox="-96 -118 192 185" aria-hidden="true">{% include sample-step.svg %}</svg>
      </div>
      <figcaption>Publish one PDF with your steps and an optional cover, contents and bill of materials. Sample step shown as an illustration.</figcaption>
    </figure>
  </div>
</section>

<section class="band dark">
  <h2>SAGA for Fusion, Blender and Stream Deck</h2>
  <div class="scroll" tabindex="0" role="region" aria-label="SAGA for each application">
  <table class="tbl">
    <thead><tr>
      <td></td>
      <th scope="col"><a href="{{ '/fusion/' | relative_url }}">Fusion</a> <small>Available{% if fusion.show_purchase and fusion.price != '' %}, {{ fusion.price | escape }}{% endif %}</small></th>
      <th scope="col"><a href="{{ '/blender/' | relative_url }}">Blender</a> <small>Coming soon{% if blender.show_purchase and blender.price != '' %}, {{ blender.price | escape }}{% endif %}</small></th>
      <th scope="col"><a href="{{ '/streamdeck/' | relative_url }}">Stream Deck</a> <small>Coming soon, free companion</small></th>
    </tr></thead>
    <tbody>
      <tr><th scope="row">Works in</th><td>Autodesk Fusion on Windows</td><td>Blender, in a workspace alongside your scene</td><td>Stream Deck keys and dials. Requires the matching SAGA add-on</td></tr>
      <tr><th scope="row">Building a step</th><td>Capture the Fusion view, then add markup and part callouts</td><td>Save the part arrangement, choose a view mode, capture, and add annotations if needed</td><td>Planned: keys for common actions, with status on keys and dials where supported</td></tr>
      <tr><th scope="row">Product options</th><td>One split with up to five paths</td><td>Option groups and branches, including nested branches that rejoin common steps</td><td>Handled in the add-on</td></tr>
      <tr><th scope="row">Output</th><td>PDF assembly guide with an optional bill of materials</td><td>Assembly manual, bill of materials, publication data and an optional ZIP to share</td><td>Handled in the add-on</td></tr>
    </tbody>
  </table>
  </div>
</section>

<section class="band white">
  <div class="split">
    <div>
      <h2>Help and support</h2>
      <p style="margin-top:18px">Find a fix in Troubleshooting, or email <a href="mailto:sagaappsupport@gmail.com">sagaappsupport@gmail.com</a>. Support hours are Monday to Friday, 10 a.m. to 5 p.m. Eastern, except holidays.</p>
      <div class="acts"><a class="btn plain" href="{{ '/troubleshooting.html' | relative_url }}">Open Troubleshooting</a></div>
    </div>
    <ul class="rows two">
      <li><a href="{{ '/quick-start.html' | relative_url }}">Quick Start, from first launch to PDF</a></li>
      <li><a href="{{ '/user-guide.html' | relative_url }}">User Guide</a></li>
      <li><a href="{{ '/troubleshooting.html#saga-does-not-appear-in-fusion' | relative_url }}">SAGA does not appear in Fusion</a></li>
      <li><a href="{{ '/troubleshooting.html#a-captured-image-is-wrong-or-outdated' | relative_url }}">A captured image is wrong or outdated</a></li>
      <li><a href="{{ '/troubleshooting.html#pdf-generation-fails' | relative_url }}">PDF generation fails</a></li>
      <li><a href="{{ '/troubleshooting.html#a-trial-or-purchase-is-not-recognized' | relative_url }}">A trial or purchase is not recognized</a></li>
    </ul>
  </div>
</section>

<section class="band">
  <div class="split">
    <div><h2>One-time purchase, free 30-day trial</h2><div class="acts"><a class="btn" href="{{ fusion.purchase_url }}">Start free trial</a><a href="{{ '/fusion/' | relative_url }}">About SAGA for Fusion</a></div></div>
    <dl class="facts">
      <div><dt>Price</dt><dd>{{ fusion.price | escape }} for SAGA for Fusion on the {{ fusion.store_name | escape }}. Not a subscription.</dd></div>
      <div><dt>Trial</dt><dd>30 days, fully functional, with no watermark on your PDFs.</dd></div>
      <div><dt>Your files</dt><dd>Projects, captures and PDFs stay in the local folders you choose. SAGA contacts Autodesk only to verify access.</dd></div>
      <div><dt>Commercial use</dt><dd>Allowed. You keep ownership of your models, projects and published guides. See <a href="{{ '/licensing.html' | relative_url }}">Licensing</a>.</dd></div>
      <div><dt>Requirements</dt><dd>Autodesk Fusion on Windows. macOS is not supported.</dd></div>
    </dl>
  </div>
</section>
<script src="{{ '/assets/fold.js' | relative_url }}" defer></script>
