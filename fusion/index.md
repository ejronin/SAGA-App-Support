---
layout: default
title: SAGA for Fusion
description: SAGA is a Windows add-in for Autodesk Fusion that creates illustrated PDF assembly instructions and bills of materials from your 3D model. Includes a 30-day trial.
image: /assets/seo/saga-social-preview.png
permalink: /fusion/
---
{% assign commerce = site.data.platforms.fusion %}
<section class="prod">
  <div>
    <p class="status"><span class="badge on">Available</span> Version 1.0.2, on the Autodesk Design and Make Marketplace</p>
    <h1>SAGA for Fusion</h1>
    <p class="lead">Give the builder a guide that runs from first part to finished build. List your parts, capture each step, add markup and publish a PDF without leaving Autodesk Fusion.</p>
    <p><a href="{{ '/fusion/assembly-instructions/' | relative_url }}">Follow an assembly guide tutorial and see a sample PDF.</a></p>
    <div class="acts">
      {%- if commerce.show_purchase and commerce.purchase_url != '' %}
      <a class="btn" href="{{ commerce.purchase_url | escape }}">Start free trial</a>
      {%- endif %}
    </div>
    <p class="terms"><a href="#price">30-day trial · no watermark · {{ commerce.price | escape }} one-time · Windows</a></p>
    <p class="note soon"><strong>Coming soon in SAGA 1.5:</strong> upgrades and a new look. Version 1.0.2 is the current release.</p>
  </div>
  <figure style="margin:0"><div class="shot crop"><img src="{{ '/assets/fusion_user_guide/publication_images/13_markup_combined_example.png' | relative_url }}" width="725" height="958" alt="The SAGA Markup tab with a captured Fusion view, a label, alignment guides, a part callout and a marker"></div><figcaption><b>Actual product capture.</b> The Markup tab in SAGA 1.0.2.</figcaption></figure>
</section>

<section class="band white">
  <h2>How it works</h2>
  <ol class="flow">
    <li>{% include icon.html name="project" %}<strong>Project</strong>Enter the product and manual details, then select New Project. SAGA creates the project folder.</li>
    <li>{% include icon.html name="parts" %}<strong>Parts</strong>Add parts, hardware, tools and consumables, or import a CSV or XLSX list. Each item can then be assigned to steps.</li>
    <li>{% include icon.html name="steps" %}<strong>Steps</strong>Select Capture View, add the instruction and markup, then select Apply Markup to Step. The step is saved for the guide.</li>
    <li>{% include icon.html name="validate" %}<strong>Check Project</strong>Run the check. SAGA lists errors to fix and warnings to review.</li>
    <li>{% include icon.html name="publish" %}<strong>PDF</strong>Choose the page size and sections, then select Generate PDF. SAGA saves one PDF in the project folder.</li>
  </ol>
</section>

<section class="band">
  <div class="split">
    <h2>Documentation</h2>
    <ul class="rows">
      <li><a href="{{ '/quick-start.html' | relative_url }}"><strong>Quick Start</strong>Install SAGA and make your first PDF guide.</a></li>
      <li><a href="{{ '/user-guide.html' | relative_url }}"><strong>User Guide</strong>Instructions for projects, parts, steps, markup, configuration paths and PDFs.</a></li>
      <li><a href="{{ '/troubleshooting.html' | relative_url }}"><strong>Troubleshooting</strong>Fix startup, project, capture, PDF and Marketplace access problems.</a></li>
      <li><a href="{{ '/faq.html' | relative_url }}"><strong>FAQ</strong>Answers about features, platforms, the trial and licensing.</a></li>
      <li><a href="{{ '/support.html' | relative_url }}"><strong>Support</strong>Support hours, what’s covered and what to include in a request.</a></li>
      <li><a href="{{ '/release-notes.html' | relative_url }}"><strong>Release Notes</strong>What’s included in version 1.0.2.</a></li>
    </ul>
  </div>
</section>

<section class="band white" id="price">
  <div class="split">
    <div>
      <h2>{{ commerce.price | escape }}, one-time purchase</h2>
      <p style="margin-top:18px">Available from the {{ commerce.store_name | escape }}.</p>
      {%- if commerce.show_purchase and commerce.purchase_url != '' %}
      <div class="acts"><a class="btn" href="{{ commerce.purchase_url | escape }}">{{ commerce.purchase_label | escape }}</a></div>
      {%- endif %}
    </div>
    <dl class="facts">
      <div><dt>Free trial</dt><dd>30 days, fully functional, with no watermark on your PDFs.</dd></div>
      <div><dt>Requirements</dt><dd>Autodesk Fusion on Windows. macOS is not supported.</dd></div>
      <div><dt>Your files</dt><dd>Projects, captures and PDFs stay in the local folders you choose.</dd></div>
      <div><dt>Support</dt><dd>Email <a href="mailto:sagaappsupport@gmail.com">sagaappsupport@gmail.com</a>, Monday to Friday, 10 a.m. to 5 p.m. Eastern, except holidays.</dd></div>
      <div><dt>Policies</dt><dd><a href="{{ '/privacy.html' | relative_url }}">Privacy</a>, <a href="{{ '/licensing.html' | relative_url }}">Licensing</a>, <a href="{{ '/refunds.html' | relative_url }}">Refunds</a>, <a href="{{ '/updates.html' | relative_url }}">Release and Update Policy</a></dd></div>
    </dl>
  </div>
</section>
