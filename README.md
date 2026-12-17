<div align="center">

<a href="https://logicansoo.github.io/CHRONOS-1/"><img src="assets/chronos-banner.svg" width="100%" alt="CHRONOS — Explore the world."></a>

# CHRONOS

**Search a question. Discover its connections. Keep the whole story.**

An open, local-first knowledge explorer that turns isolated facts into interactive, source-linked histories.

[**Explore the live app →**](https://logicansoo.github.io/CHRONOS-1/) &nbsp;·&nbsp; [**Try OpenAI →**](https://logicansoo.github.io/CHRONOS-1/#q=OpenAI) &nbsp;·&nbsp; [**Download offline HTML ↓**](https://github.com/logicansoo/CHRONOS-1/raw/refs/heads/main/dist/chronos.html)

[![MIT](https://img.shields.io/badge/MIT-open%20source-d8e9df?style=flat-square&labelColor=292e3c)](LICENSE)
[![Local first](https://img.shields.io/badge/local%20first-no%20paid%20API%20keys-e1d8f5?style=flat-square&labelColor=292e3c)](PRIVACY.md)
[![CI](https://github.com/logicansoo/CHRONOS-1/actions/workflows/ci.yml/badge.svg)](https://github.com/logicansoo/CHRONOS-1/actions/workflows/ci.yml)
[![Pages](https://github.com/logicansoo/CHRONOS-1/actions/workflows/pages.yml/badge.svg)](https://github.com/logicansoo/CHRONOS-1/actions/workflows/pages.yml)

<sub>Version 1.0 · One HTML file · No account required · Inter + Public Sans</sub>

</div>

<br>

## 01 / Start with a question.

A quiet canvas, eight public-interest categories and a single search field. No setup, no distracting dashboard before you begin.

<div align="center">

<a href="https://logicansoo.github.io/CHRONOS-1/"><img src="assets/screens/01-home.png" width="100%" alt="Actual CHRONOS first screen: white canvas, empty search field and eight illustrated category shortcuts"></a>

<sub>01 — The actual first screen, captured in a fresh Chromium browser profile.</sub>

</div>

<br>

## 02 / Watch knowledge come alive.

Search **OpenAI** and explore a selected research lineage from its 2015 announcement to later public milestones. Follow the relationships, select a node to change focus, and move through dated records without leaving the page.

<div align="center">

<a href="https://logicansoo.github.io/CHRONOS-1/#q=OpenAI"><img src="assets/screens/02-openai.png" width="100%" alt="Actual OpenAI search result, showing Living Connections, linked chronology and the selected source record"></a>

<sub>02 — The real OpenAI search results. Shape encodes record type; directed links represent indexed statements, not proof of causation.</sub>

</div>

[**Explore this exact query ↗**](https://logicansoo.github.io/CHRONOS-1/#q=OpenAI)

<br>

## 03 / Take the discovery with you.

Click **Save briefing**. CHRONOS renders the current graph, selected story, source reference and up to eight dated milestones into a single **1800 × 1440 PNG** — a visual note you can keep, share or revisit offline.

<div align="center">

<a href="assets/screens/03-briefing.png"><img src="assets/screens/03-briefing.png" width="82%" alt="Actual 1800 by 1440 PNG downloaded from Save briefing after searching OpenAI"></a>

<sub>03 — The original image exported from the same OpenAI exploration. Click to inspect it at full resolution. Private notes are excluded.</sub>

</div>

<br>

## A small interface. A deeper way to explore.

**Living Connections** — forward and reverse relationship discovery, two-step expansion, semantic glyphs, proximity previews and smooth node entrances. Click a node to refocus its neighborhood.

**Connected Timeline** — see dated milestones in order, keep the selected era, and inspect the source for each indexed relationship.

**World Explorer** — eight broad domains, flexible year and topic search, region and record-type filters, and additional records separated from evidence-linked nodes.

**Research to keep** — local notes, shareable view links, PNG briefings, JSON and SVG exports, and browser print/PDF.

**Local first** — 141 public records, 44 curated links, original vector artwork and locally embedded variable fonts. Optional Live sources query Wikimedia directly; no paid API key or application backend.

<div align="center">

[World affairs](https://logicansoo.github.io/CHRONOS-1/#q=world%20affairs) · [Science & space](https://logicansoo.github.io/CHRONOS-1/#q=space) · [Technology](https://logicansoo.github.io/CHRONOS-1/#q=technology) · [Arts & culture](https://logicansoo.github.io/CHRONOS-1/#q=culture) · [Sports](https://logicansoo.github.io/CHRONOS-1/#q=sports) · [Economy](https://logicansoo.github.io/CHRONOS-1/#q=economy) · [Nature](https://logicansoo.github.io/CHRONOS-1/#q=environment) · [Health](https://logicansoo.github.io/CHRONOS-1/#q=health)

</div>

## Open the hood

```text
Query  →  Entity resolution  →  Public relationship index
                                     │
                       bounded forward / reverse expansion
                                     │
                   Graph + chronology + source + briefing
```

Native SVG and Canvas. No browser runtime framework. Node.js 26 LTS and Python 3.15 development tooling. Ubuntu, Windows and Chromium / Firefox / WebKit release checks; independent macOS compatibility.

```sh
git clone https://github.com/logicansoo/CHRONOS-1.git
cd CHRONOS-1
npm run serve
```

<details>
<summary>Developer details, reproducibility and limitations</summary>

The standalone edition opens directly in a browser. The bundled collection is selective, not an exhaustive encyclopedia or a real-time news feed. Enable Live sources to search beyond it. Remote availability and coverage depend on Wikimedia; dated and undated records are distinguished. Public data and editorial links can contain errors and do not establish causal relationships.

The three README images are browser captures and the real PNG export, produced by `tools/capture-readme.cjs` in an isolated profile without external requests or personal notes. See [toolchain](TOOLCHAIN.md), [design system](DESIGN_SYSTEM.md), [changelog](CHANGELOG.md), [privacy](PRIVACY.md), and [data & media rights](THIRD_PARTY.md).

</details>

<br>

<div align="center">

**The world is connected. Explore it.**

If CHRONOS helps you discover something new, consider giving it a star or contributing a sourced record.

[MIT license](LICENSE) &nbsp;·&nbsp; [Contribute](CONTRIBUTING.md) &nbsp;·&nbsp; [Privacy](PRIVACY.md) &nbsp;·&nbsp; [Security](SECURITY.md)

<sub>Built with ChatGPT-assisted development. Independent; not affiliated with OpenAI or Wikimedia.</sub>

</div>
