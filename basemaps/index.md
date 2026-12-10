---
title: Choosing a basemap
summary: "Vector and raster basemap options, MapLibre GL, and self-hosting OS Open Zoomstack."
parent: Tools and guides
nav_order: 1
has_children: false
published: true
---

# Choosing a basemap

Your basemap gives a context to everything you plot on top of it. Picking between vector and raster tiles early on will save you refactoring headaches down the road.

## Vector tiles vs raster tiles

| Feature             | Vector tiles (recommended)                    | Raster tiles                       |
| :------------------ | :-------------------------------------------- | :--------------------------------- |
| **How it works**    | Images rendered client-side on the fly        | Pre-rendered image tiles (PNG/JPG) |
| **Styling**         | Customisable on the client (mute/hide layers) | Fixed styling baked into images    |
| **Resolution**      | Sharp on all displays (Retina/4K)             | Can blur between zoom levels       |
| **Rotation/3D**     | Smooth 360° rotation, upright labels          | Flat bitmap rotation               |
| **Best suited for** | Interactive apps, dashboards, custom branding | Simple prototypes, legacy outputs  |

{: .note }

> **Our advice:** Default to **vector tiles**. They let you customise your background so your own data takes centre stage.

## Your main options

### OS Maps API (Ordnance Survey)

- Official Great Britain basemaps via [OS Data Hub](https://osdatahub.os.uk/) in vector tiles and Web Map Tile Service (WMTS) or ZXY raster tiles.
- Pre-built styles: Outdoor, Road, Light, and Night. The _Light_ style is ideal for letting custom data stand out.
- Available in Web Mercator (`EPSG:3857`) and British National Grid (`EPSG:27700`) coordinate systems.

### MapLibre and open data

- Open-source vector map rendering for the web.
- Pair with OpenMapTiles, Protomaps, or open tile endpoints.
- No vendor lock-in, zero tracking, Mapbox style spec compatible. [maplibre.org](https://maplibre.org/).

For source layers to overlay or turn into your own tiles, [Overture Maps](https://overturemaps.org/) provides open buildings, places, and transportation data. Check the theme-specific licences and attribution before combining sources.

### Mapbox

- Commercial mapping with the Mapbox Studio editor.
- Generous free tier for prototypes, but pricing scales on monthly active users (MAUs).

### Leaflet

- Lightweight (40KB) 2D library for raster tiles with community plugins for vector tiles. Great for prototypes and very quick to get started.

## Self-hosting OS Open Zoomstack

If you'd rather host your own vector basemap—avoiding third-party API limits, external dependencies, or tile fees—you can self-host Ordnance Survey's open basemap using our [catalyst-open-zoomstack](https://github.com/Geovation/catalyst-open-zoomstack) tool:

{% include repo_card.html
  repo="Geovation/catalyst-open-zoomstack"
  title="catalyst-open-zoomstack"
  tag="Shell & Python"
  description="Process nationwide OS Open Zoomstack Mapbox Tiles (.mbtiles) into static vector tiles or a single serverless PMTiles archive."
  details="Hosting: deploy the static tile directory to Amazon S3, Azure Blob Storage, or GitHub Pages for pennies per month with zero server maintenance."
%}

### How to host Open Zoomstack

1. **Download Open Zoomstack**: Get the nationwide `.mbtiles` package free under the Open Government Licence (OGL) from the [OS Data Hub Downloads API](https://osdatahub.os.uk/downloads/open/OpenZoomstack).
2. **Convert tiles**: Clone [catalyst-open-zoomstack](https://github.com/Geovation/catalyst-open-zoomstack) and run the conversion script to generate either static XYZ vector tile folders or a single `.pmtiles` archive.
3. **Deploy to object storage**: Upload the tile files to Amazon S3, Azure Blob Storage, Cloudflare R2, or GitHub Pages with CORS headers enabled.
4. **Render with MapLibre**: Point your MapLibre GL style directly at your storage endpoint or use the client-side PMTiles plugin. You get a nationwide vector basemap for pennies per month with zero backend server maintenance.

## Generating custom vector tiles

To build your own vector tiles from custom GeoJSON or spatial layers, you could use [tippecanoe](https://github.com/felt/tippecanoe):

{% include code_snippet.html
  title="Generate PMTiles archive"
  description="Convert GeoJSON features into a single-file serverless vector tile archive with automatic zoom-dropping."
  lang="bash"
  code="tippecanoe -o parcels.pmtiles -zg --drop-densest-as-needed input.geojson"
%}

## Quick startup code example: minimal MapLibre map

{% capture maplibre_js %}
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const map = new maplibregl.Map({
container: "map",
style: "https://api.os.uk/maps/vector/v1/vts/resources/styles?key=YOUR_OS_API_KEY",
center: [-0.0984, 51.5246],
zoom: 14,
});
{% endcapture %}
{% include code_snippet.html
  title="Minimal MapLibre GL map"
  description="Initialize an interactive vector map using the OS Maps Vector Tile API."
  lang="javascript"
  code=maplibre_js
%}

## Projections & styling resources

- Projections guide: [OS More than Maps: Coordinate reference systems](https://docs.os.uk/more-than-maps)
- Design advice: [OS Blog: Designing effective basemaps](https://www.ordnancesurvey.co.uk/blog/effective-basemaps)
- Catalist listing of basemaps data: [Catalist: Basemaps & Terrain]({{ site.baseurl }}/catalist/Basemaps%20&%20Terrain.html)
