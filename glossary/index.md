---
title: Startup glossary
summary: "Plain-English definitions for geospatial acronyms, coordinates, and property terms."
parent: Tools and guides
nav_order: 7
has_children: false
published: true
---

# Startup glossary

Plain-English definitions for geospatial acronyms, property identifiers, and coordinate systems.

{% include essential_reading.html
  title="What is geospatial?"
  url="https://geovation.uk/insights/what-is-geospatial/"
  source="Geovation blog"
  description="Bryn Medd-Sygrove introduces geospatial data, where it comes from, and how it can be used."
%}

## Property & identifiers

- **UPRN (Unique Property Reference Number)**: The definitive identifier for every addressable property in Great Britain. Use this as a spine to join addresses, title polygons, energy certificates, and planning records.
- **USRN (Unique Street Reference Number)**: The persistent identifier for every road, street, and path in Great Britain.
- **OSID (Ordnance Survey Identifier)**: A unique ID assigned to every individual feature in the OS NGD.
- **NPS (National Polygon Service)**: HM Land Registry's definitive vector boundary polygons for registered freehold and leasehold property titles in England and Wales.
- **PPD (Price Paid Data)**: Open data tracking residential property sales in England and Wales sold for full market value since 1995.
- **EPC (Energy Performance Certificate)**: Property energy efficiency ratings (A to G), floor areas, and heating specs published by the government.
- **Cadastre**: A public register or map showing legal land parcel boundaries and property ownership.

## Coordinates & projections

- **CRS / SRS (Coordinate / Spatial Reference System)**: A mathematical framework defining how coordinates on a round Earth map to flat screens and databases.
- **EPSG:27700 (British National Grid / BNG)**: The standard UK projection measured in metres east and north from the Isles of Scilly. Always use this for accurate area and distance calculations in Great Britain.
- **EPSG:4326 (WGS84)**: Coordinates measured in latitude and longitude degrees. The global standard for GPS and GeoJSON coordinates.
- **EPSG:3857 (Web Mercator)**: The standard projection used by web slippy maps (OpenStreetMap, MapLibre, Google Maps). Distorts area near the poles, so reproject before measuring land areas.

## Boundary & census hierarchies

- **OA (Output Area)**: The smallest UK census geography (~40–250 households).
- **LSOA (Lower Layer Super Output Area)**: Neighbourhood census units (~1,500 residents). The standard building block for indices of deprivation, crime statistics, and broadband speed data.
- **MSOA (Middle Layer Super Output Area)**: Intermediate statistical units (~7,500 residents).
- **LAD (Local Authority District)**: Administrative boundaries for local councils and planning authorities.
- **IMD (Index of Multiple Deprivation)**: Official government measure of relative neighbourhood deprivation across seven domains (income, employment, health, education, crime, housing, living environment).
- **NSPL (National Statistics Postcode Lookup)**: ONS database mapping every UK postcode to administrative, health, and parliamentary areas.

## Web maps & data formats

- **GeoJSON**: Open standard JSON format for sharing points, lines, polygons, and attributes. Default coordinates are WGS84 (`EPSG:4326`).
- **GeoPackage (GPKG)**: Modern, open, single-file SQLite database for spatial data. The recommended open replacement for legacy ESRI Shapefiles.
- **Vector tiles**: Compressed binary tiles (MVT) containing raw geometry coordinates rendered dynamically in the browser via WebGL. Allows custom client-side styling and 3D tilting.
- **PMTiles**: A single-file archive format for vector or raster tiles. Lets you host nationwide basemaps on S3 or Azure Blob Storage without running a tile server.
- **OGC (Open Geospatial Consortium)**: The international standards body defining spatial web protocols (WMS, WFS, OGC API - Features).
- **WMS / WMTS (Web Map / Tile Service)**: OGC standards for serving pre-rendered raster map images.
- **WFS / OGC API - Features**: Standards for querying raw vector geometries and attributes over HTTP.
- **Isochrone**: A polygon outline showing the area reachable from a point within a specific travel time or walking duration.

## Environmental & satellite

- **COG (Cloud Optimized GeoTIFF)**: A GeoTIFF raster file organized so cloud applications can read just the pixels they need via HTTP range requests without downloading the entire file.
- **STAC (SpatioTemporal Asset Catalog)**: Standard JSON specification for organizing and searching satellite and aerial imagery.
- **NDVI (Normalized Difference Vegetation Index)**: A satellite metric calculated from red and near-infrared light reflecting plant greenness and vegetation health.
- **SSSI (Site of Special Scientific Interest)**: Protected conservation areas in Great Britain with strict planning restrictions.
- **NVZ (Nitrate Vulnerable Zone)**: Agricultural areas with strict regulations on fertilizer run-off into catchments.

## Databases & analytics

- **PostGIS**: Spatial database extender for PostgreSQL. Adds spatial data types, spatial operators, and spatial indexing.
- **GIST (Generalized Search Tree)**: The standard indexing method in PostGIS for bounding box queries. Essential for high-performance spatial joins.
- **DuckDB spatial**: In-process analytical database that can query GeoJSON, Shapefiles, and Parquet directly in memory with SQL.
