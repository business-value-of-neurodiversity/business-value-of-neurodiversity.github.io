// Which editions get which pages. An edition can switch pages off by listing them in
// `hidden_pages` in its event.json (e.g. ["event-details", "event-sponsors"]).
// The page templates paginate over these lists, so a hidden page is simply not built.
import fs from "node:fs";
import path from "node:path";

const PAGES = {
  home: "home",
  schedule: "schedule",
  speakers: "speakers",
  eventDetails: "event-details",
  eventSponsors: "event-sponsors",
  organizers: "organizers",
};

export default function () {
  const dataDir = path.resolve("src/_data");
  const events = JSON.parse(fs.readFileSync(path.join(dataDir, "events.json"), "utf8"));
  const result = Object.fromEntries(Object.keys(PAGES).map((k) => [k, []]));
  for (const e of events) {
    const file = path.join(dataDir, "editions", e.slug, "event.json");
    const hidden = JSON.parse(fs.readFileSync(file, "utf8")).hidden_pages ?? [];
    for (const [key, page] of Object.entries(PAGES)) {
      if (!hidden.includes(page)) result[key].push(e);
    }
  }
  return result;
}
