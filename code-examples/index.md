---
title: Code examples
summary: "Individual Python labs for OS Places, NGD Features, and joining APIs, linked directly to the scripts."
parent: Tools and guides
nav_order: 8
has_children: false
published: true
---

# Code examples

Practical Python labs from the Geovation Tech Team. Each link opens the individual example on GitHub, where you can read or download the full script. We keep the code in [Geovation/code_examples_labs](https://github.com/Geovation/code_examples_labs) rather than duplicating it here.

## Before you start

- Use Python and install the dependencies imported by your chosen script. Most examples use `requests`; the street-search example also uses `shapely`.
- Create an [OS Data Hub](https://osdatahub.os.uk/) project with access to the APIs the example calls. Replace the API-key placeholder locally and never commit a real key.
- Check the script's collection versions, coordinates, input values, and data licensing before running it. These are learning examples, not production-ready services.
- Code examples are MIT licensed. OS data and API terms apply separately.

## OS Places: address search

- [Text search](https://github.com/Geovation/code_examples_labs/blob/master/OS%20Places/text_search.py): Find addresses from a free-text query.
- [Postcode search](https://github.com/Geovation/code_examples_labs/blob/master/OS%20Places/postcode_search.py): Retrieve addresses for a postcode.
- [UPRN search](https://github.com/Geovation/code_examples_labs/blob/master/OS%20Places/uprn_search.py): Look up an address by its Unique Property Reference Number.
- [Bounding-box search](https://github.com/Geovation/code_examples_labs/blob/master/OS%20Places/bounding_box_search.py): Find addresses inside a rectangular area.
- [Radius search](https://github.com/Geovation/code_examples_labs/blob/master/OS%20Places/radius_search.py): Search within a distance of a point.
- [Polygon search](https://github.com/Geovation/code_examples_labs/blob/master/OS%20Places/polygon_search.py): Retrieve addresses within a supplied polygon.
- [Neighbouring addresses](https://github.com/Geovation/code_examples_labs/blob/master/OS%20Places/neighboring_addresses.py): Resolve an address and find nearby addresses.
- [Bulk address matching](https://github.com/Geovation/code_examples_labs/blob/master/OS%20Places/bulk_address_match.py): Match CSV address records and write enriched results. Start with the repository's [sample address CSV](https://github.com/Geovation/code_examples_labs/blob/master/Data/sample_addresses.csv).
- [Search methods together](https://github.com/Geovation/code_examples_labs/blob/master/OS%20Places/search_examples.py): Compare text, postcode, UPRN, bounding-box, radius, and polygon queries in one script.

## OS NGD Features

- [Pagination](https://github.com/Geovation/code_examples_labs/blob/master/OS%20NGD%20Features/pagination.py): Follow paginated Features API responses for a bounding-box query.
- [Multiple OS IDs](https://github.com/Geovation/code_examples_labs/blob/master/OS%20NGD%20Features/multiple_OSID_search.py): Retrieve several features by their OS identifiers.
- [Buildings from a site name](https://github.com/Geovation/code_examples_labs/blob/master/OS%20NGD%20Features/building_from_site_name.py): Find a named site and retrieve its associated buildings.

See [Using OS NGD APIs]({{ site.baseurl }}/os-ngd-apis/) for API setup and reusable wrappers.

## Joining APIs together

- [Address to site](https://github.com/Geovation/code_examples_labs/blob/master/Joining%20our%20APIs%20together/Address_to_site.py): Resolve an address with OS Places, then find its NGD site.
- [UPRN to buildings](https://github.com/Geovation/code_examples_labs/blob/master/Joining%20our%20APIs%20together/UPRN_to_buildings.py): Turn a UPRN into coordinates and query the building at that point.
- [Buildings to addresses](https://github.com/Geovation/code_examples_labs/blob/master/Joining%20our%20APIs%20together/buildings_to_addresses.py): Use UPRNs associated with a building to retrieve address records.
- [Buildings to sites](https://github.com/Geovation/code_examples_labs/blob/master/Joining%20our%20APIs%20together/buildings_to_sites.py): Follow building-to-site relationships in NGD.
- [Names to places](https://github.com/Geovation/code_examples_labs/blob/master/Joining%20our%20APIs%20together/names_to_places.py): Find named features and search for nearby addresses.
- [Site name to building](https://github.com/Geovation/code_examples_labs/blob/master/Joining%20our%20APIs%20together/site_name_to_building.py): Join named-site search to building-feature retrieval.
- [Site to road](https://github.com/Geovation/code_examples_labs/blob/master/Joining%20our%20APIs%20together/site_to_road.py): Follow linked identifiers from sites to road features.
- [Street search](https://github.com/Geovation/code_examples_labs/blob/master/Joining%20our%20APIs%20together/street_search.py): Combine address search, road geometry, buffering, and address filtering to find properties on a street.

For end-to-end architecture ideas, see [Example workflows]({{ site.baseurl }}/patterns/).
