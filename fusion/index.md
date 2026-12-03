---
layout: page
title: SAGA for Fusion
permalink: /fusion/
---

<style>
.platform-doc-home {
  --docs-border: var(--saga-border);
  --docs-panel: var(--saga-surface);
  --docs-panel-hover: var(--saga-surface);
  --docs-text: var(--saga-paper);
  --docs-muted: var(--saga-muted);
  --docs-accent: var(--saga-cyan);
}

.platform-doc-home .platform-brand {
  margin: 0.25rem 0 1rem;
  text-align: center;
}

.platform-doc-home .platform-brand img {
  display: inline-block;
  width: auto;
  max-width: min(640px, 100%);
  height: auto;
  border: 0;
  box-shadow: none;
}

.platform-doc-home .platform-intro {
  max-width: 70ch;
  margin: 0 auto 1.35rem;
  color: var(--saga-paper);
  font-size: 1.08rem;
  line-height: 1.55;
  text-align: center;
}

.platform-doc-home .docs-status {
  display: grid;
  grid-template-columns: 125px minmax(0, 1fr);
  gap: 1rem;
  margin: 1rem 0 2rem;
  padding: 0.85rem 1rem;
  background: var(--docs-panel);
  border: 1px solid var(--docs-border);
  border-left: 3px solid var(--saga-cyan);
  border-radius: 5px;
}

.platform-doc-home .docs-status strong,
.platform-doc-home .docs-fact strong {
  color: var(--saga-paper);
}

.platform-doc-home .docs-status span,
.platform-doc-home .docs-fact span {
  color: var(--saga-paper);
}

.platform-doc-home .purchase-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin: 1rem 0 2rem;
  padding: 1rem 1.1rem;
  background: var(--docs-panel);
  border: 1px solid var(--docs-border);
  border-left: 3px solid var(--saga-cyan);
  border-radius: 6px;
}

.platform-doc-home .purchase-copy strong {
  display: block;
  margin-bottom: 0.25rem;
  color: var(--saga-paper);
  font-size: 1.08rem;
}

.platform-doc-home .purchase-copy span {
  color: var(--docs-muted);
}

.platform-doc-home .purchase-link,
.platform-doc-home .purchase-link:visited {
  flex: 0 0 auto;
  padding: 0.62rem 0.85rem;
  color: var(--saga-carbon);
  background: var(--saga-cyan);
  border-radius: 5px;
  font-weight: 800;
  text-decoration: none;
}

.platform-doc-home .purchase-link:hover,
.platform-doc-home .purchase-link:focus-visible {
  background: var(--saga-cyan);
  text-decoration: none;
}

.platform-doc-home h2 {
  margin-top: 2.1rem;
  padding-top: 0.25rem;
}

.platform-doc-home .docs-index-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.8rem;
  margin: 1rem 0 2rem;
}

.platform-doc-home .docs-index-card,
.platform-doc-home .docs-index-card:visited {
  display: block;
  min-height: 100%;
  box-sizing: border-box;
  padding: 1rem 1.05rem;
  color: var(--docs-text);
  background: var(--docs-panel);
  border: 1px solid var(--docs-border);
  border-radius: 6px;
  text-decoration: none;
}

.platform-doc-home .docs-index-card strong {
  display: block;
  margin-bottom: 0.35rem;
  color: var(--saga-paper);
  font-size: 1.03rem;
}

.platform-doc-home .docs-index-card > span:last-child {
  display: block;
  color: var(--docs-muted);
  line-height: 1.45;
}

.platform-doc-home .docs-index-label {
  display: block;
  margin-bottom: 0.45rem;
  color: var(--docs-accent) !important;
  font-size: 0.73rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.platform-doc-home .docs-index-card:hover,
.platform-doc-home .docs-index-card:focus-visible {
  color: var(--saga-paper);
  background: var(--docs-panel-hover);
  border-color: var(--saga-border);
  text-decoration: none;
}

.platform-doc-home .docs-facts {
  margin: 0.8rem 0 2rem;
  border-top: 1px solid var(--docs-border);
}

.platform-doc-home .docs-fact {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr);
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--docs-border);
}

.platform-doc-home .docs-policy-links {
  margin-bottom: 0;
}

.platform-doc-home .platform-back {
  margin-top: 2rem;
  color: var(--saga-muted);
  font-size: 0.94rem;
}

@media screen and (max-width: 780px) {
  .platform-doc-home .docs-index-grid {
    grid-template-columns: 1fr;
  }
}

@media screen and (max-width: 600px) {
  .platform-doc-home .docs-status,
  .platform-doc-home .docs-fact {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }

  .platform-doc-home .purchase-panel {
    align-items: stretch;
    flex-direction: column;
  }

  .platform-doc-home .purchase-link {
    text-align: center;
  }
}
</style>

{% assign commerce = site.data.platforms.fusion %}

<div class="platform-doc-home">

<p class="platform-brand">
  <img src="{{ '/assets/saga-for-fusion.svg' | relative_url }}" alt="SAGA for Fusion">
</p>

<p class="platform-intro">Create clear, illustrated assembly guides directly from Autodesk Fusion with SAGA's project, parts, step, markup, configuration, and PDF-authoring workflow.</p>

<div class="docs-status" role="status">
  <strong>Release status</strong>
  <span>SAGA 1.0.2 is <strong>LIVE</strong> on the Autodesk Design and Make Marketplace.</span>
</div>

{% if commerce.show_purchase and commerce.purchase_url != '' %}
<div class="purchase-panel">
  <div class="purchase-copy">
    <strong>{{ commerce.price | escape }}</strong>
    <span>Available from {{ commerce.store_name | escape }}.</span>
  </div>
  <a class="purchase-link" href="{{ commerce.purchase_url | escape }}">{{ commerce.purchase_label | escape }} →</a>
</div>
{% endif %}

<h2>Start here</h2>

<div class="docs-index-grid">
  <a class="docs-index-card" href="{{ '/quick-start.html' | relative_url }}">
    <span class="docs-index-label">Getting started</span>
    <strong>Quick Start</strong>
    <span>Go from first launch to a finished SAGA PDF.</span>
  </a>

  <a class="docs-index-card" href="{{ '/user-guide.html' | relative_url }}">
    <span class="docs-index-label">Full reference</span>
    <strong>User Guide</strong>
    <span>Projects, captures, BOMs, steps, markup, configuration paths, publication, and access.</span>
  </a>

  <a class="docs-index-card" href="{{ '/troubleshooting.html' | relative_url }}">
    <span class="docs-index-label">Recovery</span>
    <strong>Troubleshooting</strong>
    <span>Work through common startup, project, capture, publication, and Marketplace-access problems.</span>
  </a>
</div>

<h2>Help and reference</h2>

<div class="docs-index-grid">
  <a class="docs-index-card" href="{{ '/faq.html' | relative_url }}">
    <strong>FAQ</strong>
    <span>Common product, platform, trial, licensing, and workflow questions.</span>
  </a>

  <a class="docs-index-card" href="{{ '/support.html' | relative_url }}">
    <strong>Support</strong>
    <span>Support hours, coverage, and what to include when reporting a problem.</span>
  </a>

  <a class="docs-index-card" href="{{ '/release-notes.html' | relative_url }}">
    <strong>Release Notes</strong>
    <span>Current release information and documented changes.</span>
  </a>
</div>

<h2>Product information</h2>

<div class="docs-facts" role="list">
  <div class="docs-fact" role="listitem">
    <strong>Platform</strong>
    <span>Windows with Autodesk Fusion.</span>
  </div>
  <div class="docs-fact" role="listitem">
    <strong>Project storage</strong>
    <span>SAGA projects, captures, guide content, and generated PDFs stay in the local folders you choose.</span>
  </div>
  <div class="docs-fact" role="listitem">
    <strong>Marketplace access</strong>
    <span>One-time purchase with Autodesk's Free 30-Day Trial option enabled for the current Marketplace release.</span>
  </div>
  <div class="docs-fact" role="listitem">
    <strong>Support</strong>
    <span>Email <a href="mailto:sagaappsupport@gmail.com">sagaappsupport@gmail.com</a>.</span>
  </div>
</div>

<h2>Policies</h2>

<p class="docs-policy-links"><a href="{{ '/privacy.html' | relative_url }}">Privacy</a> · <a href="{{ '/licensing.html' | relative_url }}">Licensing</a> · <a href="{{ '/refunds.html' | relative_url }}">Refunds</a> · <a href="{{ '/updates.html' | relative_url }}">Release and Update Policy</a></p>

<p class="platform-back"><a href="{{ '/' | relative_url }}">← Choose another SAGA platform</a></p>

</div>
