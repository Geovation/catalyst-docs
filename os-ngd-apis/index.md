---
title: Using OS NGD APIs
summary: "Practical OS National Geographic Database queries, Python wrappers, and deployment templates."
parent: Tools and guides
nav_order: 2
has_children: false
published: true
---

# Using OS NGD APIs

The Ordnance Survey National Geographic Database (OS NGD) APIs let you query Great Britain's core spatial layers directly from code across nine themes (Building, Address, Transport, Land, Water, Structures, and more).

Access is managed through the [OS Data Hub](https://osdatahub.os.uk/).

## OS NGD API architecture

There are three main ways to pull NGD data into your project:

1. **OS NGD API - Features**: Follows the Open Geospatial Consortium (OGC) API - Features standard. Returns raw GeoJSON vector features queried by bounding box (`bbox`), geometry intersection, or Common Query Language (CQL) attribute filters. Web Feature Service (WFS) enabled for desktop GIS.
2. **OS NGD API - Tiles**: Serves vector tiles directly for visual map rendering in MapLibre GL, Mapbox, or desktop GIS.
3. **OS Select + Build**: Custom data package generator. Select exact feature types and geographic areas to download flat files for bulk database ingestion and offline processing efficiency.

## Quick API query patterns

{% include code_snippet.html
  title="1. Bounding box query (GeoJSON)"
  description="Query building features within a WGS84 bounding box [minX, minY, maxX, maxY]."
  lang="bash"
  code="curl -s 'https://api.os.uk/features/ngd/ofa/v1/collections/bld-fts-buildingpart-1/items?bbox=-0.100,51.520,-0.095,51.525&limit=10&key=$OS_API_KEY' | jq '.features[0].properties'"
%}

{% include code_snippet.html
  title="2. Discover available collections"
  description="List all available NGD feature collections accessible with your API key."
  lang="bash"
  code="curl -s 'https://api.os.uk/features/ngd/ofa/v1/collections?key=$OS_API_KEY' | jq '.collections[] | {id: .id, title: .title}'"
%}

## NGD wrappers

Querying the raw NGD API across multiple collections or large boundary polygons means handling pagination, coordinate transformations, and rate limits yourself.

To save you writing all that plumbing, Murray on our Tech Team built the open-source **Catalyst NGD Wrappers**:

{% include repo_card.html
  repo="Geovation/catalyst-ngd-wrappers-python"
  license="MIT"
  title="catalyst-ngd-wrappers-python"
  tag="Python"
  description="Lightweight Python client handling automatic pagination, collection lookups, and WKT or GeoJSON polygon queries."
%}

{% include repo_card.html
  repo="Geovation/catalyst-ngd-wrappers-azure"
  tests_url="https://github.com/Geovation/catalyst-ngd-wrappers-azure/blob/main/unit_tests.py"
  title="catalyst-ngd-wrappers-azure"
  tag="Azure Functions"
  description="Serverless Python Azure Function app pre-configured to proxy OS NGD Features API requests."
%}

{% include repo_card.html
  repo="Geovation/catalyst-ngd-wrappers-aws"
  tests_url="https://github.com/Geovation/catalyst-ngd-wrappers-aws/blob/main/unit_tests.py"
  title="catalyst-ngd-wrappers-aws"
  tag="AWS Lambda"
  description="Serverless Python AWS Lambda function pre-configured to proxy OS NGD Features API requests."
%}

{% include repo_card.html
  repo="Geovation/catalyst-deployment"
  license="MIT"
  title="catalyst-deployment"
  tag="Azure Bicep & AWS CloudFormation"
  description="1-Click infrastructure-as-code templates to deploy the NGD API wrappers and ONS proxy services."
%}

### Example: querying with the Catalyst Python wrapper

{% include code_snippet.html
  title="Query polygon intersection with Python wrapper"
  description="Fetch building parts inside a WKT polygon boundary with automatic pagination."
  lang="python"
  code="from catalyst_ngd_wrappers import items

results = items(
    collection='bld-fts-buildingpart-1',
    key='YOUR_OS_API_KEY',
    geom='POLYGON((-0.10 51.52, -0.09 51.52, -0.09 51.53, -0.10 51.53, -0.10 51.52))',
    limit=50
)

print(f'Retrieved {len(results[\"features\"])} building features')"
%}

## Official documentation

- [OS NGD technical documentation](https://docs.os.uk/osngd)
- [OS NGD data viewer](https://experience.arcgis.com/experience/88055eb5644e4d7aac88479c3f3e0a42/)
- [OS Data Hub plans](https://osdatahub.os.uk/)
