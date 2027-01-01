---
layout: default
title: SAGA for Fusion
permalink: /fusion/
---
{% assign commerce = site.data.platforms.fusion %}
<section class="prod">
  <div>
    <p class="status">SAGA 1.0.2 is live on the Autodesk Design and Make Marketplace</p>
    <h1>SAGA for Fusion</h1>
    <p class="lead">Create clear, illustrated assembly guides directly from Autodesk Fusion with SAGA's project, parts, step, markup, configuration, and PDF-authoring workflow.</p>
    <div class="acts">
      {%- if commerce.show_purchase and commerce.purchase_url != '' %}
      <a class="btn" href="{{ commerce.purchase_url | escape }}">Start free trial</a>
      <a href="#price">{{ commerce.price | escape }}, one-time purchase</a>
      {%- endif %}
    </div>
    <p class="note soon"><strong>Coming soon in SAGA 1.5:</strong> upgrades to SAGA for Fusion, along with the new look you see on this site. Version 1.0.2 is the current release.</p>
  </div>
  <figure style="margin:0"><div class="shot crop"><img src="{{ '/assets/fusion_user_guide/publication_images/13_markup_combined_example.png' | relative_url }}" width="725" height="958" alt="The SAGA Markup tab with a captured Fusion view, a label, alignment guides, a part callout and a marker"></div><figcaption>The Markup tab in SAGA 1.0.2</figcaption></figure>
</section>

<section class="band white">
  <h2>From open project to finished PDF</h2>
  <ol class="flow">
    <li>{% include icon.html name="project" %}<strong>Project</strong>Name the product and manual, add a logo and cover image, and choose where the project lives.</li>
    <li>{% include icon.html name="parts" %}<strong>Parts</strong>Add parts, hardware, tools and consumables, or import a CSV or XLSX bill of materials.</li>
    <li>{% include icon.html name="steps" %}<strong>Steps</strong>Capture the Fusion view, write the instruction and add markup. Split the guide when a product has options.</li>
    <li>{% include icon.html name="validate" %}<strong>Check Project</strong>Find what’s missing before you publish. Errors stop the PDF, warnings don’t.</li>
    <li>{% include icon.html name="publish" %}<strong>PDF</strong>Publish one PDF in US Letter or A4, portrait or landscape, with an optional cover, contents and bill of materials.</li>
  </ol>
</section>

<section class="band">
  <div class="split">
    <h2>Start here</h2>
    <ul class="rows">
      <li><a href="{{ '/quick-start.html' | relative_url }}"><strong>Quick Start</strong>Go from first launch to a finished SAGA PDF.</a></li>
      <li><a href="{{ '/user-guide.html' | relative_url }}"><strong>User Guide</strong>Projects, captures, BOMs, steps, markup, configuration paths, publication, and access.</a></li>
      <li><a href="{{ '/troubleshooting.html' | relative_url }}"><strong>Troubleshooting</strong>Work through common startup, project, capture, publication, and Marketplace-access problems.</a></li>
      <li><a href="{{ '/faq.html' | relative_url }}"><strong>FAQ</strong>Common product, platform, trial, licensing, and workflow questions.</a></li>
      <li><a href="{{ '/support.html' | relative_url }}"><strong>Support</strong>Support hours, coverage, and what to include when reporting a problem.</a></li>
      <li><a href="{{ '/release-notes.html' | relative_url }}"><strong>Release Notes</strong>Current release information and documented changes.</a></li>
    </ul>
  </div>
</section>

<section class="band white" id="price">
  <div class="split">
    <div>
      <h2>{{ commerce.price | escape }}, once</h2>
      <p style="margin-top:18px">Available from the {{ commerce.store_name | escape }}.</p>
      {%- if commerce.show_purchase and commerce.purchase_url != '' %}
      <div class="acts"><a class="btn" href="{{ commerce.purchase_url | escape }}">{{ commerce.purchase_label | escape }}</a></div>
      {%- endif %}
    </div>
    <dl class="facts">
      <div><dt>Marketplace access</dt><dd>One-time purchase with Autodesk's Free 30-Day Trial option enabled for the current Marketplace release.</dd></div>
      <div><dt>Platform</dt><dd>Windows with Autodesk Fusion.</dd></div>
      <div><dt>Project storage</dt><dd>SAGA projects, captures, guide content, and generated PDFs stay in the local folders you choose.</dd></div>
      <div><dt>Support</dt><dd>Email <a href="mailto:sagaappsupport@gmail.com">sagaappsupport@gmail.com</a>.</dd></div>
      <div><dt>Policies</dt><dd><a href="{{ '/privacy.html' | relative_url }}">Privacy</a>, <a href="{{ '/licensing.html' | relative_url }}">Licensing</a>, <a href="{{ '/refunds.html' | relative_url }}">Refunds</a>, <a href="{{ '/updates.html' | relative_url }}">Release and Update Policy</a></dd></div>
    </dl>
  </div>
</section>
