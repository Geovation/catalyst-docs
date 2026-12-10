---
title: HM Land Registry
summary: "Title boundaries, ownership information, UPRN links, and property transaction data."
parent: Partner data
nav_order: 2
has_children: false
published: true
---

# HM Land Registry data and property intelligence

HM Land Registry (HMLR) tracks land and property ownership across England and Wales. You can explore their public data portal at [use-land-property-data.service.gov.uk](https://use-land-property-data.service.gov.uk/).

## Core HMLR datasets

### National Polygon Service (NPS)

- The official boundary outlines for registered freehold and leasehold titles.
- We host data on [Ellipsis Drive](https://ellipsis-drive.com/) under developer licences so you can test them out.
- Drop **Caroline** or the Tech Team a message to get access.

### Title descriptor and UPRN lookup

- Links title numbers directly to Unique Property Reference Numbers (UPRNs) and physical addresses.
- **UPRN as a spine**: Make the UPRN your primary identifier across property tables. It lets you connect titles, Ordnance Survey (OS) NGD addresses, Energy Performance Certificate (EPC) ratings, and planning records without having to wrestle with fuzzy address matching.

For energy-efficiency enrichment, the government's [energy performance of buildings data service](https://get-energy-performance-data.communities.gov.uk/) provides EPC and Display Energy Certificate bulk downloads and an API for England and Wales; registration is required. For planning context in England, use the [MHCLG Planning Data Platform](https://www.planning.data.gov.uk/) to explore conservation areas, listed buildings, and brownfield land through its map, downloads, or API.

### Price Paid Data (PPD)

- An open dataset tracking residential property sales in England and Wales sold for full market value since 1995.
- Free under the Open Government Licence (OGL) and updated monthly. Great for valuation models and quick pricing prototypes.

## INSPIRE Index Polygons

The INSPIRE Index Polygons dataset gives you indicative boundary outlines for registered freehold properties across England and Wales. It was originally published to meet the European INSPIRE Directive and is free to use under the Open Government Licence (OGL).

- **Freehold only**: Covers over 28 million registered freehold properties, but leaves out leaseholds (which you'll find in the [National Polygon Service](#national-polygon-service-nps)).
- **Light on attributes**: Kept intentionally simple for privacy. Polygons include an `INSPIREID` (National Cadastral Reference) and the boundary geometry, but **no** title numbers, owner names, or addresses.
- **Coverage and updates**: Updated monthly and organised by Local Authority district.
- **When to use**: Great for showing parcel boundaries on a map in open-data or early-stage prototypes where you don't need full title ownership or leasehold records.

### Access and links

- **Bulk download**: Download GML or ESRI Shapefiles by Local Authority district on the [HMLR Use Land and Property Data portal](https://use-land-property-data.service.gov.uk/datasets/inspire/download).
- **Documentation**: [GOV.UK INSPIRE Index Polygons guidance and technical specification](https://www.gov.uk/guidance/inspire-index-polygons-spatial-data).
- **Web Map Service (WMS)**: Connect directly in QGIS or web maps using the [HMLR INSPIRE View Service](https://www.gov.uk/guidance/inspire-index-polygons-spatial-data#accessing-the-inspire-view-service-wms) (GetCapabilities endpoint: `https://inspire.landregistry.gov.uk/inspire/ows?service=WMS&request=getcapabilities`).

## Quick startup one-liners for HMLR data

{% include code_snippet.html
  title="1. Stream and filter monthly Price Paid Data (CSV)"
  description="Filter recent property transactions for a specific postcode district (e.g. EC1)."
  lang="bash"
  code="curl -s 'http://prod.publicdata.landregistry.gov.uk.s3-website-eu-west-1.amazonaws.com/pp-monthly-update-new-tables.csv' | grep ',EC1' | head -n 10"
%}

{% include code_snippet.html
  title="2. Extract sales records into JSON"
  description="Parse price, sale date, postcode, and property type into a structured JSON stream using awk and jq."
  lang="bash"
  code="curl -s 'http://prod.publicdata.landregistry.gov.uk.s3-website-eu-west-1.amazonaws.com/pp-monthly-update-new-tables.csv' | awk -F',' '{print \"{\\\"price\\\":\"$2\",\\\"date\\\":\"$3\",\\\"postcode\\\":\"$4\",\\\"type\\\":\"$5\"}\"}' | jq . | head -n 10"
%}

{% capture sqlite_import %}
sqlite3 property.db <<EOF
.mode csv
.import pp-monthly-update-new-tables.csv price_paid
SELECT COUNT(*), AVG(CAST(c1 AS INT)) FROM price_paid;
EOF
{% endcapture %}
{% include code_snippet.html
  title="3. Load Price Paid CSV into local SQLite"
  description="Create a local database table and compute average transaction price in one command."
  lang="bash"
  code=sqlite_import
%}

## Combining HMLR and OS data

A standard Geovation prototype flow:

1. **OS Places API**: Resolve user address input to a definitive `UPRN`.
2. **HMLR UPRN lookup**: Retrieve the title number.
3. **HMLR National Polygon Service**: Display the legal boundary polygon on an OS vector basemap.
4. **HMLR Price Paid Data**: Show transaction history.

Need advice on property data schemas? [Book a 30-minute tech clinic]({{ site.baseurl }}/tech-team/).
