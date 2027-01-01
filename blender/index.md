---
layout: default
title: SAGA for Blender
permalink: /blender/
---
{% assign commerce = site.data.platforms.blender %}
<section class="prod">
  <div>
    <p class="status">Coming soon</p>
    <h1>SAGA for Blender</h1>
    <p class="lead">Create step-by-step assembly guides inside Blender. SAGA for Blender is in development for model kits, props, figures, mechanisms and other 3D projects.</p>
    {%- if commerce.show_purchase and commerce.purchase_url != '' %}
    <div class="acts"><a class="btn" href="{{ commerce.purchase_url | escape }}">{{ commerce.purchase_label | escape }}</a><span>{{ commerce.price | escape }} from {{ commerce.store_name | escape }}</span></div>
    {%- endif %}
  </div>
  <figure class="modes" data-modes style="margin:0">
    <svg viewBox="-112 -142 224 212" role="img" aria-label="Sample assembly shown in the chosen view mode">{% include sample-step.svg %}</svg>
    <div role="group" aria-label="View mode">
      <button type="button" value="normal" aria-pressed="false">Normal</button>
      <button type="button" value="isolate" aria-pressed="false">Isolate</button>
      <button type="button" value="ghost" aria-pressed="false">Ghost</button>
      <button type="button" value="highlight" aria-pressed="true">Highlight New</button>
      <button type="button" value="showall" aria-pressed="false">Show All</button>
    </div>
    <figcaption>Planned view modes. Select one to see how it shows the current step. Illustration, not a screenshot.</figcaption>
  </figure>
</section>

<section class="band white">
  <h2>Planned features</h2>
  <div class="quad">
    <div><h3>Work in your scene</h3><p>Arrange the parts in 3D, save the arrangement for each step, choose a view mode and capture it. Blender’s modeling and editing tools stay as they are.</p></div>
    <div><h3>Project profiles</h3><p>Start with a profile for terrain and model kits, cosplay and props, figures and statues, articulated or kinetic work, or a general project.</p></div>
    <div><h3>Recapture reminders</h3><p>Each step keeps its parts, arrangement, view mode, capture and annotations. If the arrangement changes after a capture, SAGA can flag the step for recapture.</p></div>
    <div><h3>Options and branches</h3><p>Add alternate configurations to a guide, including nested paths that rejoin common steps.</p></div>
  </div>
</section>

<section class="band dark">
  <h2>How it works</h2>
  <ol class="path">
    <li>Project</li><li>Parts &amp; Materials</li><li>Starting Arrangement</li><li>Steps</li><li>Parts Used</li><li>Arrangement</li><li>Visualization</li><li>Capture</li><li class="opt">Annotations, optional</li><li>Review / Validate</li><li>Publication</li>
  </ol>
  <p style="margin:36px 0 0">Publication is planned to create the assembly manual, a bill of materials and publication data, with an optional ZIP to share.</p>
</section>

<section class="band">
  <div class="split">
    <h2>Availability</h2>
    <dl class="facts">
      <div><dt>Release</dt><dd>Coming soon. SAGA for Blender is not available to download yet.</dd></div>
      <div><dt>Documentation</dt><dd>The Quick Start, User Guide, Troubleshooting and FAQ will be published here with the release.</dd></div>
      <div><dt>Available now</dt><dd><a href="{{ '/fusion/' | relative_url }}">SAGA for Fusion</a>, with a free 30-day trial.</dd></div>
      <div><dt>Questions</dt><dd>Email <a href="mailto:sagaappsupport@gmail.com">sagaappsupport@gmail.com</a>.</dd></div>
    </dl>
  </div>
</section>
