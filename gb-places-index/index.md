---
title: GB Places Index
parent: Tools and guides
nav_order: 4
has_children: false
published: true
---

# GB Places Index

**GB Places Index** (GB Name Index) combines Ordnance Survey [OS Open Names](https://www.ordnancesurvey.co.uk/products/os-open-names) and [Overture Maps Places](https://overturemaps.org/) into one searchable index of place names across Great Britain.

It is built by the Geovation Tech Team for startups and developers who need instant place search or gazetteer autocompletion without paying commercial geocoding fees or maintaining backend search servers.

{% include repo_card.html
  repo="Geovation/gb-name-index"
  title="gb-name-index"
  tag="JavaScript & Python"
  description="Client-side Great Britain place name index combining OS Open Names and Overture Places. No API keys, no backend servers, zero monthly hosting costs."
  details="Live demo: geovation.github.io/gb-name-index | Search harness: geovation.github.io/gb-name-index/harness/"
%}

## Why use GB Places Index?

- **Zero backend infrastructure**: Searches query a public, static index hosted on GitHub Pages using lightweight byte-range requests.
- **No API keys or quotas**: Build prototypes and public apps without third-party rate limits, API keys, or surprise invoices.
- **Combined data sources**: Combines the authoritative geographic accuracy of OS Open Names with commercial and points-of-interest coverage from Overture Maps.
- **Lightweight client**: A small JavaScript library with fast prefix search, local caching, and category filtering.

## Quick links

- **Interactive Search Harness**: Test place queries live in the [GB Name Index Search Harness](https://geovation.github.io/gb-name-index/harness/).
- **Project Documentation**: [geovation.github.io/gb-name-index](https://geovation.github.io/gb-name-index/)
- **GitHub Repository**: [github.com/Geovation/gb-name-index](https://github.com/Geovation/gb-name-index)

## Installing the JavaScript library

Install a versioned client package directly from GitHub:

{% include code_snippet.html
  title="Install via npm"
  description="Install the client library from the Geovation GitHub repository tag."
  lang="bash"
  code="npm install @geovation/gb-name-index@github:Geovation/gb-name-index#v0.1.0"
%}

## JavaScript example: Prefix place search

You can query the index directly from your web application or backend Node.js service:

{% capture gb_index_js %}
import { createIndexClient } from "@geovation/gb-name-index";

// Initialise client pointing at the public static index
const client = createIndexClient({
  baseUrl: "https://geovation.github.io/gb-name-index/data"
});

// Search for places matching a name prefix
const results = await client.search("Clerkenwell", {
  limit: 10
});

results.forEach(place => {
  console.log(`${place.name} (${place.county || place.country}) - [${place.longitude}, ${place.latitude}]`);
});
{% endcapture %}
{% include code_snippet.html
  title="Query places in JavaScript"
  description="Search for GB places and retrieve normalized coordinates and administrative metadata."
  lang="javascript"
  code=gb_index_js
%}

## Typical use cases

1. **Map search bars**: Autocomplete place names and centre your [MapLibre GL basemap]({{ site.baseurl }}/basemaps/) on selected coordinates.
2. **Onboarding forms**: Help users pick their town, village, or locality without expensive geocoding API calls.
3. **Data cleansing**: Standardise rough location names against authoritative OS and Overture place records.
