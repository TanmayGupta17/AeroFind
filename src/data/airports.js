export const airports = [
  airport("HNL", "Daniel K. Inouye International Airport", "Honolulu", "US", "US-HI", ["Oahu", "Honolulu International"], 95),
  airport("OGG", "Kahului Airport", "Kahului", "US", "US-HI", ["Maui"], 84),
  airport("KOA", "Ellison Onizuka Kona International Airport", "Kailua-Kona", "US", "US-HI", ["Big Island", "Kona"], 76),
  airport("LIH", "Lihue Airport", "Lihue", "US", "US-HI", ["Kauai"], 70),

  airport("YYZ", "Toronto Pearson International Airport", "Toronto", "CA", "CA-ON", ["Pearson", "Toronto"], 96),
  airport("YTZ", "Billy Bishop Toronto City Airport", "Toronto", "CA", "CA-ON", ["Toronto Island"], 72),
  airport("YHM", "John C. Munro Hamilton International Airport", "Hamilton", "CA", "CA-ON", ["Hamilton Ontario"], 52),
  airport("ONT", "Ontario International Airport", "Ontario", "US", "US-CA", ["Ontario California"], 62),

  airport("DPS", "Ngurah Rai International Airport", "Denpasar", "ID", "ID-BA", ["Bali", "Denpasar Bali"], 92),
  airport("BPN", "Sultan Aji Muhammad Sulaiman Sepinggan Airport", "Balikpapan", "ID", "ID-KI", ["Balikpapan"], 58),

  airport("MIA", "Miami International Airport", "Miami", "US", "US-FL", ["South Florida"], 98),
  airport("MCO", "Orlando International Airport", "Orlando", "US", "US-FL", ["Orlando Florida"], 94),
  airport("FLL", "Fort Lauderdale-Hollywood International Airport", "Fort Lauderdale", "US", "US-FL", ["Fort Lauderdale"], 86),
  airport("TPA", "Tampa International Airport", "Tampa", "US", "US-FL", ["Tampa Bay"], 82),
  airport("JAX", "Jacksonville International Airport", "Jacksonville", "US", "US-FL", ["Jacksonville Florida"], 66),
  airport("LSC", "La Florida Airport", "La Serena", "CL", "CL-CO", ["La Florida Chile"], 28),

  airport("BAH", "Bahrain International Airport", "Manama", "BH", "BH-13", ["Bahrain", "Al Muharraq"], 84),
  airport("BLR", "Kempegowda International Airport", "Bengaluru", "IN", "IN-KA", ["Bangalore", "Bengaluru"], 88),
  airport("TUL", "Tulsa International Airport", "Tulsa", "US", "US-OK", ["Tulsa"], 65),
  airport("CTA", "Catania-Fontanarossa Airport", "Catania", "IT", "IT-82", ["Catania Sicily"], 73),
  airport("BRU", "Brussels Airport", "Brussels", "BE", "BE-VBR", ["Zaventem", "Bruxelles", "Brussel"], 90),

  airport("LHR", "Heathrow Airport", "London", "GB", "GB-ENG", ["London Heathrow"], 100),
  airport("LGW", "Gatwick Airport", "London", "GB", "GB-ENG", ["London Gatwick"], 92),
  airport("STN", "Stansted Airport", "London", "GB", "GB-ENG", ["London Stansted"], 78),
  airport("LCY", "London City Airport", "London", "GB", "GB-ENG", ["London City"], 70),
  airport("LTN", "Luton Airport", "London", "GB", "GB-ENG", ["London Luton"], 68),
  airport("YXU", "London International Airport", "London", "CA", "CA-ON", ["London Ontario"], 48),
  airport("LOZ", "London-Corbin Airport", "London", "US", "US-KY", ["London Kentucky"], 18, "limited"),

  airport("HND", "Tokyo Haneda Airport", "Tokyo", "JP", "JP-13", ["Haneda", "東京", "とうきょう", "Tokyo"], 99),
  airport("NRT", "Narita International Airport", "Tokyo", "JP", "JP-12", ["Narita", "東京", "とうきょう", "Tokyo"], 94),
  airport("PEK", "Beijing Capital International Airport", "Beijing", "CN", "CN-BJ", ["北京", "Peking"], 95),
  airport("PKX", "Beijing Daxing International Airport", "Beijing", "CN", "CN-BJ", ["北京", "Daxing"], 87),
  airport("ICN", "Incheon International Airport", "Seoul", "KR", "KR-28", ["Seoul", "서울", "仁川"], 98),
  airport("GMP", "Gimpo International Airport", "Seoul", "KR", "KR-11", ["Seoul Gimpo", "서울"], 76),
  airport("DXB", "Dubai International Airport", "Dubai", "AE", "AE-DU", ["دبي", "دﺑﻲ", "Dubayy"], 99),
  airport("DWC", "Al Maktoum International Airport", "Dubai", "AE", "AE-DU", ["Dubai World Central", "دبي"], 62),

  airport("GRU", "Sao Paulo/Guarulhos International Airport", "Sao Paulo", "BR", "BR-SP", ["São Paulo", "Sao Paulo", "Guarulhos"], 96),
  airport("CGH", "Congonhas Airport", "Sao Paulo", "BR", "BR-SP", ["São Paulo Congonhas", "Sao Paulo"], 78),
  airport("VCP", "Viracopos International Airport", "Campinas", "BR", "BR-SP", ["Sao Paulo Viracopos", "São Paulo Viracopos"], 67),
  airport("FCO", "Leonardo da Vinci-Fiumicino Airport", "Rome", "IT", "IT-62", ["Roma", "Rome Fiumicino"], 93),
  airport("CIA", "Ciampino Airport", "Rome", "IT", "IT-62", ["Roma Ciampino"], 55),
  airport("MUC", "Munich Airport", "Munich", "DE", "DE-BY", ["München", "Muenchen"], 94),
  airport("CDG", "Charles de Gaulle Airport", "Paris", "FR", "FR-IDF", ["Paris CDG"], 97),
  airport("ORY", "Paris Orly Airport", "Paris", "FR", "FR-IDF", ["Paris Orly"], 84),
  airport("JFK", "John F. Kennedy International Airport", "New York", "US", "US-NY", ["JFK", "New York JFK"], 98)
];

export const places = [
  place("region", "US-HI", "Hawaii", "State", "US", ["Hawai'i", "Maui", "Oahu", "Kauai", "Big Island"], ["HNL", "OGG", "KOA", "LIH"], 120),
  place("region", "CA-ON", "Ontario", "Province", "CA", ["Ontario Canada", "Ontario province"], ["YYZ", "YTZ", "YHM", "YXU"], 104),
  place("region", "US-FL", "Florida", "State", "US", ["Florida USA", "Florida United States"], ["MIA", "MCO", "FLL", "TPA", "JAX"], 118),
  place("tourism_region", "ID-BA", "Bali", "Island / Province", "ID", ["Denpasar Bali", "Pulau Bali"], ["DPS"], 112),

  place("city", "LON", "London", "Metro area", "GB", ["LON", "London UK", "Londn"], ["LHR", "LGW", "STN", "LCY", "LTN"], 125, "LON"),
  place("city", "YXU-LON", "London, Ontario", "City", "CA", ["London Ontario"], ["YXU"], 62),
  place("city", "LOZ-LON", "London, Kentucky", "City", "US", ["London Kentucky"], ["LOZ"], 26),
  place("city", "TYO", "Tokyo", "Metro area", "JP", ["TYO", "東京", "とうきょう"], ["HND", "NRT"], 124, "TYO"),
  place("city", "BJS", "Beijing", "Metro area", "CN", ["BJS", "北京", "Peking"], ["PEK", "PKX"], 112, "BJS"),
  place("city", "SEL", "Seoul", "Metro area", "KR", ["SEL", "서울"], ["ICN", "GMP"], 116, "SEL"),
  place("city", "DXB-METRO", "Dubai", "Metro area", "AE", ["دبي", "دﺑﻲ", "Dubayy"], ["DXB", "DWC"], 114),
  place("city", "SAO", "Sao Paulo", "Metro area", "BR", ["São Paulo", "Sao Paulo", "SAO"], ["GRU", "CGH", "VCP"], 113, "SAO"),
  place("city", "ROM", "Rome", "Metro area", "IT", ["Roma", "ROM"], ["FCO", "CIA"], 95, "ROM"),
  place("city", "MUC-METRO", "Munich", "City", "DE", ["München", "Muenchen"], ["MUC"], 92),
  place("city", "BRU-METRO", "Brussels", "City", "BE", ["Bruxelles", "Brussel", "Zaventem"], ["BRU"], 90)
];

export const countryNames = {
  AE: "United Arab Emirates",
  BE: "Belgium",
  BH: "Bahrain",
  BR: "Brazil",
  CA: "Canada",
  CL: "Chile",
  CN: "China",
  DE: "Germany",
  FR: "France",
  GB: "United Kingdom",
  ID: "Indonesia",
  IN: "India",
  IT: "Italy",
  JP: "Japan",
  KR: "South Korea",
  US: "United States"
};

export const regionNames = {
  "US-HI": "Hawaii",
  "CA-ON": "Ontario",
  "US-CA": "California",
  "ID-BA": "Bali",
  "US-FL": "Florida",
  "CL-CO": "Coquimbo",
  "BH-13": "Capital Governorate",
  "IN-KA": "Karnataka",
  "US-OK": "Oklahoma",
  "IT-82": "Sicily",
  "BE-VBR": "Flemish Brabant",
  "GB-ENG": "England",
  "US-KY": "Kentucky",
  "JP-13": "Tokyo",
  "JP-12": "Chiba",
  "CN-BJ": "Beijing",
  "KR-28": "Incheon",
  "KR-11": "Seoul",
  "AE-DU": "Dubai",
  "BR-SP": "Sao Paulo",
  "IT-62": "Lazio",
  "DE-BY": "Bavaria",
  "FR-IDF": "Ile-de-France",
  "US-NY": "New York"
};

function airport(iata, name, city, country, region, aliases = [], rankBoost = 50, serviceLevel = "commercial") {
  return {
    type: "airport",
    iata,
    name,
    city,
    country,
    region,
    aliases,
    rankBoost,
    serviceLevel
  };
}

function place(type, id, name, kind, country, aliases, airportCodes, rankBoost, code = null) {
  return {
    type,
    id,
    code,
    name,
    kind,
    country,
    aliases,
    airportCodes,
    rankBoost
  };
}
