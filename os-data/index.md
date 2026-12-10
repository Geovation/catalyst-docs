---
title: Ordnance Survey
summary: "OS NGD, APIs, More than Maps, and sample data for location-based products."
parent: Partner data
nav_order: 1
has_children: false
published: true
---

# Ordnance Survey data and documentation

Ordnance Survey (OS) is Great Britain's national mapping agency, established over 230 years ago. OS maintains the authoritative geographic data for the country, supporting national infrastructure, public services, and commercial innovation.

## The OS NGD in numbers

The National Geographic Database (OS NGD) is the central spatial data platform for Great Britain:

- **9 themes**: Address, Buildings, Land, Land Use, Transport Features, Transport Network, Transport RAMI (Routing and Asset Management Information), Structures, Water Features, Water Network, Analytical & Statistical Units, and Geographical Names
- **13 collections**: Grouping related features across Great Britain and surrounding islands
- **75+ feature types**: From individual building parts and site access points to pavement networks and tidal boundaries
- **600+ million features**: Continuously maintained with persistent identifiers: Unique Property Reference Numbers (UPRNs), Unique Street Reference Numbers (USRNs), and Ordnance Survey Identifiers (OSIDs)

To explore the layers and attribution visually, use the [ArcGIS NGD Data Viewer](https://experience.arcgis.com/experience/88055eb5644e4d7aac88479c3f3e0a42/).

## Accessing OS NGD via the OS Data Hub

All OS data is accessed through the [OS Data Hub](https://osdatahub.os.uk/). There are three main ways to consume NGD data:

- **OS NGD API - Features**: Vector features returned as GeoJSON via the Open Geospatial Consortium (OGC) API - Features standard. Query by bounding box (`bbox`), geometry intersection, or Common Query Language (CQL) filter. Web Feature Service (WFS) enabled for desktop GIS.
- **OS NGD API - Tiles**: Vector tiles for client-side rendering in MapLibre GL, Mapbox, or QGIS.
- **OS Select + Build**: Create custom data packages filtered down to specific feature types and geographic areas. Generates flat files for local database ingestion and storage efficiency.

## Other essential OS APIs

- **OS Vector Tile API**: Multi-zoom basemaps in Web Mercator (`EPSG:3857`) and British National Grid (`EPSG:27700`).
- **OS Places API**: Address and postcode lookup matching against AddressBase Premium and Royal Mail Postcode Address File (PAF) data.
- **OS Downloads API**: Automated downloads of open and premium data packages.
- **More than maps**: Invaluable OS guides on coordinate reference systems, address matching, and routing algorithms at [docs.os.uk/more-than-maps](https://docs.os.uk/more-than-maps).

## Ellipsis Drive sample data

So you can experiment with real data before committing to production infrastructure, we host sample extracts on [Ellipsis Drive](https://ellipsis-drive.com/):

- **20 15km x 15km grids**: Rich OS data extracts covering England, Scotland, and Wales across urban, suburban, rural, and coastal landscapes.
- **HM Land Registry National Polygon Service**: Legal boundary parcels across England and Wales.
- **Geovation Exploration Licence (GEL)**: A developer licence that lets all community members explore and prototype for free.
- **Access**: Drop the Tech Team a message to get an invite and have an initial data clinic.

### APIs versus bulk address data

- **OS Places API**: Zero local database overhead and always queries the latest release. Perfect for web search inputs, checkout autocomplete, and on-demand validation.
- **Bulk AddressBase downloads**: Ingesting AddressBase into your own PostgreSQL/PostGIS database eliminates API latency and per-request costs when batch-processing millions of records. The trade-off is that you'll need to handle monthly change-only updates (COU) and manage database indexing yourself.

## Quick startup one-liners for OS APIs

Replace `$OS_API_KEY` with your key from [OS Data Hub](https://osdatahub.os.uk/):

{% include code_snippet.html
  title="1. Search address by postcode (OS Places API)"
  description="Query address records and definitive UPRNs for a UK postcode."
  lang="bash"
  code="curl -s 'https://api.os.uk/search/places/v1/postcode?postcode=EC1V1JN&key=$OS_API_KEY' | jq '.results[0].DPA.ADDRESS'"
%}

{% include code_snippet.html
  title="2. Reverse geocode nearest address"
  description="Find the nearest address and UPRN within a 50m radius of latitude/longitude coordinates."
  lang="bash"
  code="curl -s 'https://api.os.uk/search/places/v1/nearest?point=51.5246,-0.0984&radius=50&key=$OS_API_KEY' | jq '.results[].DPA | {address: .ADDRESS, uprn: .UPRN}'"
%}

{% include code_snippet.html
  title="3. Query building features in a bounding box"
  description="Fetch building parts inside a WGS84 bounding box from the OS NGD Features API."
  lang="bash"
  code="curl -s 'https://api.os.uk/features/ngd/ofa/v1/collections/bld-fts-buildingpart-1/items?bbox=-0.100,51.520,-0.095,51.525&limit=5&key=$OS_API_KEY' | jq '.features[].properties'"
%}

## Need help integrating OS data?

Have questions on OS NGD queries or API integration? [Book a 30-minute tech clinic]({{ site.baseurl }}/tech-team/) with us.
