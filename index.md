---
layout: default
title: Create assembly guides in Autodesk Fusion (Fusion 360)
description: Create PDF assembly instructions directly from your Autodesk Fusion model. Capture each step, add markup and a parts list, and publish a guide your builder can follow.
image: /assets/seo/saga-social-preview.png
---
{% assign fusion = site.data.platforms.fusion %}
<section class="stage" data-stage>
  <svg viewBox="-112 -142 224 212" role="img" aria-label="Create assembly guides from your 3D models. Illustration of a sample assembly with the drive gear coming down into the bearing">{% include sample-step.svg %}</svg>
  <div class="say">
    <h1>Every build has an order</h1>
    <p class="lead">Turn your Autodesk Fusion model into a guide the builder can follow. Capture each step, mark it up, and publish a PDF with a parts list.</p>
    <div><a class="btn" href="{{ '/quick-start.html' | relative_url }}">Read the Quick Start</a><p class="terms"><a href="{{ '/fusion/assembly-instructions/' | relative_url }}">Assembly tutorial and sample PDF</a> · Version 1.0.2 · Windows</p></div>
    <div class="card" aria-live="polite">
      <h2 id="st-t">Seat the drive gear</h2>
      <p id="st-d">Shaft up. It should turn freely before you go on.</p>
      <div><span id="st-n">1 × Drive gear</span><span class="mono" id="st-c">DG-18</span></div>
    </div>
    <p class="cap"><b>Illustration.</b> Sample guide, step <span id="st-k">3</span> of 6.</p>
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
  <h2>Show every step, from first part to finished build</h2>
  <svg class="fold-art" role="img" aria-label="The S in SAGA folds into a block with one open seat, and the magenta piece lowers in last"></svg>
  <img class="fold-still" src="{{ '/assets/app-icon/saga-assembly-symbol.svg' | relative_url }}" width="360" height="360" alt="A block with its last piece lowering into place">
</section>

<section class="band white">
  <h2>Capture, mark up, publish</h2>
  <p class="lead" style="margin-top:20px;max-width:56ch">The person holding the parts didn’t design them. Put every step in order, and they have a guide they can follow without you in the room.</p>
  <div class="pair">
    <figure>
      <div class="crop"><img src="{{ '/assets/fusion_user_guide/publication_images/13_markup_combined_example.png' | relative_url }}" width="725" height="958" alt="A captured Fusion view in SAGA with a label, alignment guides, a part callout and a marker"></div>
      <figcaption><b>Actual product capture.</b> Arrange the model in Fusion and capture the view. Add arrows, alignment lines, labels and callouts linked to your parts list.</figcaption>
    </figure>
    <figure>
      <div class="sheet">
        <div><b>3</b><h3>Seat the drive gear</h3><p>Shaft up. It should turn freely before you go on.</p><p class="mono">1 × DG-18</p></div>
        <svg viewBox="-96 -118 192 185" aria-hidden="true">{% include sample-step.svg %}</svg>
      </div>
      <figcaption><b>Illustration.</b> Publish one PDF with your steps and an optional cover, contents and bill of materials.</figcaption>
    </figure>
  </div>
</section>

<section class="band dark">
  <h2>SAGA for Fusion, Blender and Stream Deck</h2>
  <table class="tbl" role="table">
    <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Product</th><th role="columnheader" scope="col">Works in</th><th role="columnheader" scope="col">Building a step</th><th role="columnheader" scope="col">Product options</th><th role="columnheader" scope="col">Output</th></tr></thead>
    <tbody role="rowgroup">
      <tr role="row"><th role="rowheader" scope="row"><span class="badge on">Available</span><a href="{{ '/fusion/' | relative_url }}">SAGA for Fusion</a></th><td role="cell" data-l="Works in">Autodesk Fusion on Windows</td><td role="cell" data-l="Building a step">Capture the Fusion view, then add markup and part callouts</td><td role="cell" data-l="Product options">One split with up to five paths</td><td role="cell" data-l="Output">PDF assembly guide with an optional bill of materials</td></tr>
      <tr role="row"><th role="rowheader" scope="row"><span class="badge">Planned</span><a href="{{ '/blender/' | relative_url }}">SAGA for Blender</a></th><td role="cell" data-l="Works in">Blender, in a workspace alongside your scene</td><td role="cell" data-l="Building a step">Planned: save the part arrangement, choose a view mode, capture, and annotate if needed</td><td role="cell" data-l="Product options">Planned: option groups and branches, including nested branches that rejoin common steps</td><td role="cell" data-l="Output">Planned: assembly manual, bill of materials, publication data and an optional ZIP to share</td></tr>
      <tr role="row"><th role="rowheader" scope="row"><span class="badge">Planned</span><a href="{{ '/streamdeck/' | relative_url }}">SAGA for Stream Deck</a><small>Free companion</small></th><td role="cell" data-l="Works in">Stream Deck keys and dials, with the matching SAGA add-on</td><td role="cell" data-l="Building a step">Planned: keys for common actions, with status on keys and dials where supported</td><td role="cell" data-l="Product options">Handled in the add-on</td><td role="cell" data-l="Output">Handled in the add-on</td></tr>
    </tbody>
  </table>
</section>

<section class="band white">
  <div class="split">
    <div>
      <h2>Help and support</h2>
  <p>New to assembly documentation? <a href="{{ '/fusion/assembly-instructions/' | relative_url }}">Learn how to create assembly instructions in Fusion</a> and download a sample PDF to see how the finished guide is organized.</p>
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

<section class="band" id="price">
  <div class="split">
    <div><h2>Availability and requirements</h2><p>Autodesk hosts SAGA's installer, trial and purchase. This site provides documentation and support.</p><div class="acts"><a href="{{ fusion.purchase_url }}">Autodesk Marketplace listing</a><a href="{{ '/fusion/' | relative_url }}">SAGA for Fusion documentation</a></div></div>
    <dl class="facts">
      <div><dt>Price</dt><dd>{{ fusion.price | escape }} for SAGA for Fusion on the {{ fusion.store_name | escape }}. Not a subscription.</dd></div>
      <div><dt>Trial</dt><dd>30 days, fully functional, with no watermark on your PDFs.</dd></div>
      <div><dt>Your files</dt><dd>Projects, captures and PDFs stay in the local folders you choose. SAGA contacts Autodesk only to verify access.</dd></div>
      <div><dt>Licensing</dt><dd>You keep ownership of your models, projects and published guides. Fusion host licensing is separate. See <a href="{{ '/licensing.html' | relative_url }}">Licensing</a>.</dd></div>
      <div><dt>Requirements</dt><dd>Autodesk Fusion on Windows. macOS is not supported.</dd></div>
    </dl>
  </div>
</section>
<script src="{{ '/assets/fold.js' | relative_url }}" defer></script>
