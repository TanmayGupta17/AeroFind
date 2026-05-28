import { searchAirports } from "../src/search.js";

export default function handler(request, response) {
  const query = request.query?.q ?? "";
  response.setHeader("cache-control", "no-store");
  response.status(200).json({
    query,
    results: searchAirports(query)
  });
}
