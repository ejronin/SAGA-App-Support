---
layout: page
title: SAGA for Stream Deck
permalink: /streamdeck/
---

<style>
.streamdeck-coming-soon {
  --docs-border: var(--saga-border);
  --docs-panel: var(--saga-surface);
  --docs-panel-strong: var(--saga-surface);
  --docs-text: var(--saga-paper);
  --docs-muted: var(--saga-muted);
  --docs-accent: var(--saga-cyan);
  --streamdeck-accent: var(--saga-cyan);
}

.streamdeck-coming-soon .platform-brand {
  margin: 0.25rem 0 1rem;
  text-align: center;
}

.streamdeck-coming-soon .platform-brand img {
  display: inline-block;
  width: auto;
  max-width: min(720px, 100%);
  height: auto;
  border: 0;
  box-shadow: none;
}

.streamdeck-coming-soon .coming-soon-badge {
  display: table;
  margin: 0 auto 1.15rem;
  padding: 0.34rem 0.72rem;
  color: var(--saga-muted);
  background: var(--saga-surface);
  border: 1px solid var(--saga-border);
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.streamdeck-coming-soon .platform-intro {
  max-width: 74ch;
  margin: 0 auto 1.5rem;
  color: var(--saga-paper);
  font-size: 1.09rem;
  line-height: 1.6;
  text-align: center;
}

.streamdeck-coming-soon .purchase-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin: 1rem 0 2rem;
  padding: 1rem 1.1rem;
  background: var(--docs-panel);
  border: 1px solid var(--docs-border);
  border-left: 3px solid var(--streamdeck-accent);
  border-radius: 6px;
}

.streamdeck-coming-soon .purchase-copy strong {
  display: block;
  margin-bottom: 0.25rem;
  color: var(--saga-paper);
  font-size: 1.08rem;
}

.streamdeck-coming-soon .purchase-copy span {
  color: var(--docs-muted);
}

.streamdeck-coming-soon .purchase-link,
.streamdeck-coming-soon .purchase-link:visited {
  flex: 0 0 auto;
  padding: 0.62rem 0.85rem;
  color: var(--saga-carbon);
  background: var(--saga-cyan);
  border-radius: 5px;
  font-weight: 800;
  text-decoration: none;
}

.streamdeck-coming-soon .purchase-link:hover,
.streamdeck-coming-soon .purchase-link:focus-visible {
  background: var(--saga-cyan);
  text-decoration: none;
}

.streamdeck-coming-soon .overview-panel {
  margin: 1.25rem 0 2rem;
  padding: 1.1rem 1.2rem;
  background: var(--docs-panel);
  border: 1px solid var(--docs-border);
  border-left: 3px solid var(--streamdeck-accent);
  border-radius: 6px;
}

.streamdeck-coming-soon .overview-panel strong {
  color: var(--saga-paper);
}

.streamdeck-coming-soon h2 {
  margin-top: 2.2rem;
}

.streamdeck-coming-soon .difference-grid,
.streamdeck-coming-soon .docs-roadmap {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
  margin: 1rem 0 2rem;
}

.streamdeck-coming-soon .difference-card,
.streamdeck-coming-soon .roadmap-card {
  box-sizing: border-box;
  padding: 1rem 1.05rem;
  background: var(--docs-panel);
  border: 1px solid var(--docs-border);
  border-radius: 6px;
}

.streamdeck-coming-soon .difference-card strong,
.streamdeck-coming-soon .roadmap-card strong {
  display: block;
  margin-bottom: 0.38rem;
  color: var(--saga-paper);
}

.streamdeck-coming-soon .difference-card span,
.streamdeck-coming-soon .roadmap-card span {
  color: var(--docs-muted);
  line-height: 1.5;
}

.streamdeck-coming-soon .roadmap-card {
  position: relative;
  padding-top: 2.05rem;
}

.streamdeck-coming-soon .roadmap-card::before {
  content: "Coming soon";
  position: absolute;
  top: 0.72rem;
  left: 1.05rem;
  color: var(--saga-muted);
  font-size: 0.69rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.streamdeck-coming-soon .workflow-line {
  margin: 1rem 0 2rem;
  padding: 1rem 1.1rem;
  color: var(--saga-paper);
  background: var(--docs-panel-strong);
  border: 1px solid var(--docs-border);
  border-radius: 6px;
  line-height: 1.65;
}

.streamdeck-coming-soon .workflow-line strong {
  color: var(--saga-paper);
}

.streamdeck-coming-soon .platform-back {
  margin-top: 2rem;
  color: var(--saga-muted);
  font-size: 0.94rem;
}

@media screen and (max-width: 720px) {
  .streamdeck-coming-soon .difference-grid,
  .streamdeck-coming-soon .docs-roadmap {
    grid-template-columns: 1fr;
  }

  .streamdeck-coming-soon .purchase-panel {
    align-items: stretch;
    flex-direction: column;
  }

  .streamdeck-coming-soon .purchase-link {
    text-align: center;
  }
}
</style>

<div class="streamdeck-coming-soon">
  <p class="platform-brand">
    <img src="{{ '/assets/saga-for-stream-deck.svg' | relative_url }}" alt="SAGA plugin for Elgato Stream Deck" width="510" height="150">
  </p>
  <span class="coming-soon-badge">Coming Soon · Free companion</span>
  <p class="platform-intro">A dedicated companion plugin in development for SAGA assembly-guide authoring. The goal is to keep frequently used controls and meaningful workflow feedback within reach, while you work in your authoring application.</p>

  <div class="overview-panel">
    <strong>Every build tells a story.</strong> The Stream Deck companion is intended to extend SAGA's authoring workflow, not replace the host application or SAGA itself.
  </div>

  <h2>Design direction</h2>
  <div class="difference-grid">
    <div class="difference-card"><strong>Direct controls</strong><span>Recognizable, labeled pictograms for supported authoring actions, designed for quick recognition.</span></div>
    <div class="difference-card"><strong>Meaningful feedback</strong><span>Planned state-aware displays that distinguish available actions, active modes and operation results where the host integration provides that information.</span></div>
    <div class="difference-card"><strong>Device-aware layouts</strong><span>Design work covers Stream Deck XL, Stream Deck + and Stream Deck + XL, with layouts adapted to key-only and dial-equipped devices.</span></div>
    <div class="difference-card"><strong>Disciplined motion</strong><span>Motion is intended to communicate real processing or feedback, not distract from the build.</span></div>
  </div>

  <h2>Documentation being prepared</h2>
  <div class="docs-roadmap">
    <div class="roadmap-card"><strong>Setup and compatibility</strong><span>Installation, supported host versions and device requirements after qualification.</span></div>
    <div class="roadmap-card"><strong>Keys and profiles</strong><span>Supported actions, state meanings and profile configuration.</span></div>
    <div class="roadmap-card"><strong>Dials and touch displays</strong><span>Supported feedback and interactions on compatible hardware.</span></div>
    <div class="roadmap-card"><strong>Troubleshooting</strong><span>Connection, configuration and feedback recovery guidance.</span></div>
  </div>
  <p>The plugin is not yet available. It will be free and requires the corresponding SAGA add-on to be installed. Final compatibility, features and release timing will be published once confirmed. This page describes the design direction, not a shipping feature list.</p>
  <p>Elgato and Stream Deck are used solely to identify the intended hardware platform. SAGA is independently developed and is not endorsed by Elgato.</p>
  <p class="platform-back"><a href="{{ '/' | relative_url }}">← Back to SAGA platforms</a> · <a href="{{ '/support.html' | relative_url }}">Support</a></p>
</div>
