// A real answer (public lists, 23 Dec 2026), shortened to 2 of its 4 matches. Used in the 402, OpenAPI and MCP
// schemas and as the free sample. ASCII only: the 402 header is base64-encoded with btoa().
export const SCREEN_EXAMPLE: Record<string, any> = {
  "result": "possible_match",
  "matches_total": 4,
  "query": {
    "name": "Gazprombank",
    "type": "company",
    "min_score": 80,
    "lists": [
      "us",
      "uk",
      "eu"
    ]
  },
  "matches": [
    {
      "score": 100,
      "strength": "exact",
      "list": "uk",
      "reference": "RUS1072",
      "type": "company",
      "name": "Gazprombank",
      "matched_name": "Gazprombank",
      "matched_on": "main name",
      "other_names": [],
      "other_names_total": 1,
      "programs": [
        "The Russia (Sanctions) (EU Exit) Regulations 2019"
      ],
      "countries": [
        "RU"
      ]
    },
    {
      "score": 95,
      "strength": "strong",
      "list": "us",
      "reference": "17016",
      "type": "company",
      "name": "GAZPROMBANK JOINT STOCK COMPANY",
      "matched_name": "GAZPROMBANK JOINT STOCK COMPANY",
      "matched_on": "main name",
      "other_names": [
        "GAZPROMBANK OPEN JOINT STOCK COMPANY",
        "BANK GPB JSC"
      ],
      "other_names_total": 3,
      "programs": [
        "UKRAINE-EO13662",
        "RUSSIA-EO14024"
      ],
      "us_list": [
        "SDN",
        "non-SDN"
      ],
      "countries": [
        "RU",
        "MN",
        "KZ",
        "IN",
        "CN"
      ]
    }
  ],
  "lists": [
    {
      "id": "us",
      "name": "US OFAC sanctions lists (SDN and non-SDN)",
      "list_date": "2026-12-18",
      "checked_at": "2026-12-23T12:08:25Z",
      "entries": 20121
    },
    {
      "id": "uk",
      "name": "UK Sanctions List",
      "list_date": "2026-12-22",
      "checked_at": "2026-12-23T12:08:25Z",
      "entries": 6478
    },
    {
      "id": "eu",
      "name": "EU consolidated financial sanctions list",
      "list_date": "2026-12-16",
      "checked_at": "2026-12-23T12:08:26Z",
      "entries": 8009
    }
  ],
  "note": "Screening aid, not a legal decision. A possible match needs a check by a person against the official list. No match does not clear anyone: names can be written in other ways, and companies owned by a listed person can be restricted without being listed. The EU list covers people and companies whose assets are frozen, not those under trade or lending limits only.",
  "attribution": [
    "US: Office of Foreign Assets Control (OFAC), U.S. Department of the Treasury.",
    "UK: UK Sanctions List, Foreign, Commonwealth and Development Office. Contains public sector information licensed under the Open Government Licence v3.0.",
    "EU: consolidated list of persons, groups and entities subject to EU financial sanctions, (c) European Union.",
    "Names are matched by GridHub; the publishers do not endorse this service."
  ]
};
