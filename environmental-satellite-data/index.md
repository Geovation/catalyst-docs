---
title: Defra, NERC, and SAC
summary: "Environmental registers, land use, flood risk, and satellite data."
parent: Partner data
nav_order: 3
has_children: false
published: true
---

# Environmental, land use, and satellite data

Geovation works with the **Department for Environment, Food and Rural Affairs (Defra)**, the **Natural Environment Research Council (NERC)**, and the **Satellite Applications Catapult (SAC)** to support founders in our spatial prioritisation and land use accelerator track.

## Core portals

### Earth Observation Data Hub (EODH)

- **Portal:** [eodatahub.org.uk](https://eodatahub.org.uk/)
- Supported by NERC and SAC: satellite viewer, APIs, and data downloads (Sentinel, Landsat, land cover, climate metrics).
- Great for tracking vegetation health (NDVI), soil moisture, flood extents, and land use changes.

### Defra data services

Use the [Defra Data Services Platform](https://environment.data.gov.uk/) when screening sites for environmental risks or planning land use. It brings together flood warnings and risk models, river catchment ecology, soil classifications, habitats, and LiDAR.

### NERC science data

- Data from the British Geological Survey (BGS), UK Centre for Ecology & Hydrology (UKCEH), and National Centre for Atmospheric Science (NCAS).
- Includes radon, superficial geology, Land Cover Plus, and climate projections.

## Examples in practice

<figure class="editorial-figure">
  <img src="https://geovation.uk/wp-content/smush-webp/2023/10/Picture1-edit.png.webp" alt="Calendar heatmap of average daily temperatures, highlighting current and proposed summer holiday periods." loading="lazy">
  <figcaption>Comparing possible summer holiday dates using Met Office HadUK-Grid and OS AddressBase data. <a href="https://geovation.uk/insights/when-should-the-summer-holidays-be/">Read the Tech Team's analysis</a>.</figcaption>
</figure>

{% include essential_reading.html
  title="When should the summer holidays be?"
  url="https://geovation.uk/insights/when-should-the-summer-holidays-be/"
  source="Geovation Tech Team blog"
  description="Explore how school locations and historical weather grids can be combined to compare possible holiday dates."
%}

{% include essential_reading.html
  title="Tech Team x PropEco"
  url="https://geovation.uk/insights/tech-team-x-propeco/"
  source="Geovation Tech Team blog"
  description="See how the team worked with PropEco to connect property and climate data."
%}

## Quick startup one-liners for environmental APIs

These examples need `curl` and `jq`. The flood-warning query prints nothing when no warnings match.

{% include code_snippet.html
  title="1. Fetch live flood warnings near coordinates"
  description="Query active Environment Agency flood warnings within 15km of a WGS84 coordinate."
  lang="bash"
  code="curl -fsSL 'https://environment.data.gov.uk/flood-monitoring/id/floods?lat=51.524&long=-0.098&dist=15' | jq '.items[] | {description: .description, severity: .severityLevel}'"
%}

{% include code_snippet.html
  title="2. Query river monitoring stations"
  description="List up to three monitoring stations and their catchments."
  lang="bash"
  code="curl -fsSL 'https://environment.data.gov.uk/flood-monitoring/id/stations?_limit=3' | jq '.items[] | {label: .label, catchment: .catchmentName}'"
%}

{% include code_snippet.html
  title="3. Search the National Data Library"
  description="Search data.gov.uk programmatically for Defra geospatial datasets and download URLs."
  lang="bash"
  code="curl -fsSL 'https://data.gov.uk/api/3/action/package_search?q=defra+spatial&rows=3' | jq '.result.results[] | {title: .title, url: .resources[0].url}'"
%}

## Land use & satellite technical advice

Wrestling with Cloud Optimized GeoTIFFs (COGs), STAC catalogs, or Python raster pipelines (Rasterio, GDAL)? [Book a 30-minute tech clinic]({{ site.baseurl }}/tech-team/) with us.
