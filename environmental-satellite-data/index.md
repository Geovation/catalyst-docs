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

### Defra Data Services and National Data Library

- **Defra portal:** [environment.data.gov.uk](https://environment.data.gov.uk/)
- **National Data Library:** [data.gov.uk](https://data.gov.uk/)
- Home to Environment Agency flood warnings and risk models, river catchment ecology, and soil classifications.

### NERC science data

- Data from the British Geological Survey (BGS), UK Centre for Ecology & Hydrology (UKCEH), and National Centre for Atmospheric Science (NCAS).
- Includes radon, superficial geology, Land Cover Plus, and climate projections.

## Quick startup one-liners for environmental APIs

{% include code_snippet.html
  title="1. Fetch live flood warnings near coordinates"
  description="Query active Environment Agency flood warnings within 15km of a WGS84 coordinate."
  lang="bash"
  code="curl -s 'https://environment.data.gov.uk/flood-monitoring/id/floods?lat=51.524&long=-0.098&dist=15' | jq '.items[] | {description: .description, severity: .severityLevel}'"
%}

{% include code_snippet.html
  title="2. Query river monitoring stations"
  description="Retrieve real-time river level monitoring stations and catchment names."
  lang="bash"
  code="curl -s 'https://environment.data.gov.uk/flood-monitoring/id/stations?riverName=Thames' | jq '.items[0:3][] | {label: .label, catchment: .catchmentName}'"
%}

{% include code_snippet.html
  title="3. Search the National Data Library"
  description="Search data.gov.uk programmatically for Defra geospatial datasets and download URLs."
  lang="bash"
  code="curl -s 'https://data.gov.uk/api/3/action/package_search?q=defra+spatial&rows=3' | jq '.result.results[] | {title: .title, url: .resources[0].url}'"
%}

## Land use & satellite technical advice

Wrestling with Cloud Optimized GeoTIFFs (COGs), STAC catalogs, or Python raster pipelines (Rasterio, GDAL)? [Book a 30-minute tech clinic]({{ site.baseurl }}/tech-team/) with us.
