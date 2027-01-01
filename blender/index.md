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
    <p class="lead">SAGA for Blender brings structured assembly-guide authoring into Blender while leaving Blender's normal modeling and editing environment intact. It is being built for makers who need to turn complex 3D projects into clear, repeatable, publication-ready instructions.</p>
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
    <figcaption>An illustration of the five planned view modes, not a screenshot.</figcaption>
  </figure>
</section>

<section class="band white">
  <div class="split">
    <h2>The same SAGA goal, adapted to Blender</h2>
    <p>Fusion and Blender solve different kinds of 3D work, so SAGA does not force them into the same interface. Both versions focus on clear parts, ordered Steps, useful visuals, validation, and professional guide output; each version uses the workflow that fits its host application.</p>
  </div>
  <div class="quad">
    <div><h3>Built around Blender scenes</h3><p>SAGA adds a Blender-native authoring workspace around the scene instead of replacing the modeling environment. Arrange the project in 3D, save the intended Step state, choose the instructional visualization, and capture it.</p></div>
    <div><h3>Made for a broader maker mix</h3><p>Project profiles give useful starting context for terrain and model kits, cosplay and props, figures and statues, articulated or kinetic work, and general projects without splitting SAGA into separate products.</p></div>
    <div><h3>Arrangement-aware Steps</h3><p>Each Step can track the parts being used, its saved arrangement, the current visualization, capture state, and optional annotations. If the arrangement changes after capture, SAGA can flag the Step for recapture.</p></div>
    <div><h3>Options when a build really needs them</h3><p>Options and branches are available for alternate configurations, including nested paths and rejoining common Steps, but they stay out of the way for straightforward guides.</p></div>
  </div>
</section>

<section class="band dark">
  <h2>What the workflow looks like</h2>
  <ol class="path">
    <li>Project</li><li>Parts &amp; Materials</li><li>Starting Arrangement</li><li>Steps</li><li>Parts Used</li><li>Arrangement</li><li>Visualization</li><li>Capture</li><li class="opt">Annotations, optional</li><li>Review / Validate</li><li>Publication</li>
  </ol>
  <p style="margin:36px 0 0">Publication is designed to produce the assembly manual together with BOM and publication-package outputs, with an optional shareable ZIP after a successful build.</p>
</section>

<section class="band">
  <div class="split">
    <div><h2>Documentation being prepared</h2><p style="margin-top:18px">The documentation structure is already reserved here. As the Blender release is finalized, the completed pages will be connected to this overview without changing the platform path.</p></div>
    <dl class="facts">
      <div><dt>Quick Start</dt><dd>A direct first-project path from opening the SAGA workspace through a built publication.</dd></div>
      <div><dt>User Guide</dt><dd>The complete guided workflow, including project profiles, parts, arrangements, visualization, capture, annotations, options and publication.</dd></div>
      <div><dt>Troubleshooting</dt><dd>Recovery guidance for incomplete Steps, Needs Recapture, project linking, publication validation and other actionable states.</dd></div>
      <div><dt>FAQ</dt><dd>Platform, workflow, release and common-use questions once the public release details are locked.</dd></div>
    </dl>
  </div>
</section>
