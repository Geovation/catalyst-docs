const form = document.getElementById("place-search-form");
const input = document.getElementById("place-query");
const status = document.getElementById("place-search-status");
const results = document.getElementById("place-search-results");
let searchTimer;
let searchVersion = 0;
form.hidden = false;

async function searchPlaces(query, version) {
  results.setAttribute("aria-busy", "true");
  status.textContent = "Searching the live GB name index...";
  try {
    const { search } = await import("https://geovation.github.io/gb-name-index/client/index.js");
    if (version !== searchVersion) return;
    const places = await search(query, { previewLimit: 5, signal: AbortSignal.timeout(15000) });
    if (version !== searchVersion) return;
    places.slice(0, 5).forEach(function (place) {
      const item = document.createElement("li");
      const name = document.createElement("strong");
      name.textContent = place.name;
      const context = document.createElement("p");
      context.textContent = [place.category, place.locality, place.region, place.source].filter(Boolean).join(" \u00b7 ");
      item.append(name, context);
      if (Number.isFinite(place.latitude) && Number.isFinite(place.longitude)) {
        const map = document.createElement("a");
        map.href = `https://www.openstreetmap.org/?mlat=${place.latitude}&mlon=${place.longitude}#map=14/${place.latitude}/${place.longitude}`;
        map.target = "_blank";
        map.rel = "noopener noreferrer";
        map.textContent = `View on map (${place.latitude.toFixed(4)}, ${place.longitude.toFixed(4)}) \u2197`;
        item.append(map);
      }
      results.append(item);
    });
    if (!places.length) {
      status.textContent = `No places found for "${query}". Try another name or a longer prefix.`;
    } else {
      const more = places.length > 5 || places.moreAvailable;
      status.textContent = `Showing ${Math.min(places.length, 5)} results for "${query}".${more ? " Refine your search to see more specific matches." : ""}`;
    }
  } catch (error) {
    if (version !== searchVersion) return;
    console.error("GB name index search failed:", error);
    status.textContent = "The live index could not be reached. Press Enter to retry or open the full search harness below.";
  } finally {
    if (version === searchVersion) results.setAttribute("aria-busy", "false");
  }
}

function updateSearch(immediate) {
  clearTimeout(searchTimer);
  const version = ++searchVersion;
  const query = input.value.trim();
  results.replaceChildren();
  results.setAttribute("aria-busy", "false");
  if (query.replace(/[^a-z0-9]/gi, "").length < 3) {
    status.textContent = query ? "Enter at least 3 letters or numbers to search." : "";
    return;
  }

  status.textContent = "Searching the live GB name index...";
  results.setAttribute("aria-busy", "true");
  if (immediate) {
    searchPlaces(query, version);
  } else {
    searchTimer = setTimeout(function () {
      searchPlaces(query, version);
    }, 350);
  }
}

input.addEventListener("input", function () {
  updateSearch(false);
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  updateSearch(true);
});
