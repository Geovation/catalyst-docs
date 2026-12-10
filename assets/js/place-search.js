const form = document.getElementById("place-search-form");
const input = document.getElementById("place-query");
const status = document.getElementById("place-search-status");
const results = document.getElementById("place-search-results");
const button = form.querySelector("button");
form.hidden = false;

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  if (button.disabled) return;
  const query = input.value.trim();
  results.replaceChildren();
  if (query.replace(/[^a-z0-9]/gi, "").length < 3) {
    status.textContent = "Enter at least 3 letters or numbers to search.";
    input.focus();
    return;
  }

  button.disabled = true;
  results.setAttribute("aria-busy", "true");
  status.textContent = "Searching the live GB name index...";
  try {
    const { search } = await import("https://geovation.github.io/gb-name-index/client/index.js");
    const places = await search(query, { previewLimit: 5, signal: AbortSignal.timeout(15000) });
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
    console.error("GB name index search failed:", error);
    status.textContent = "The live index could not be reached. Please try again or open the full search harness below.";
  } finally {
    button.disabled = false;
    results.setAttribute("aria-busy", "false");
  }
});
