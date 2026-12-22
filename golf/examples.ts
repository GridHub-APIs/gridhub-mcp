// Real response shapes with illustrative values, trimmed to 2 rows. Used in the Bazaar output, OpenAPI and MCP
// schemas. ASCII only: the 402 header is base64-encoded with btoa().
export const GOLF_COURSE_EXAMPLE: Record<string, any> = {
  "course": {
    "id": "pebble-beach",
    "name": "Pebble Beach Golf Links",
    "locality": "Pebble Beach, California",
    "country": "US",
    "region": "north-america",
    "lat": 36.5646,
    "lon": -121.9374,
    "tz": "America/Los_Angeles"
  },
  "elevation_m": 24,
  "units": "metric",
  "model_updated_at": "2026-12-21T21:00:00Z",
  "fetched_at": "2026-12-21T23:02:13.000Z",
  "now": {
    "ts": 1797894000,
    "local": "2026-12-21T15:00:00-08:00",
    "daylight": true,
    "rain_mm": 0,
    "wind_ms": 5.1,
    "gust_ms": 7.8,
    "feels_c": 14.7,
    "temp_c": 16.2,
    "fog_pct": 0,
    "lightning": "low",
    "humidity_pct": 74.2,
    "dew_point_c": 12.2,
    "wind_from_deg": 210,
    "rain_chance_pct": 10,
    "cloud_pct": 45.3,
    "uv_index": 1.2,
    "symbol": "partlycloudy_day",
    "score": 96,
    "limits": []
  },
  "days": [
    {
      "date": "2026-12-21",
      "sunrise_local": "2026-12-21T07:17:17-08:00",
      "sunset_local": "2026-12-21T16:56:45-08:00",
      "temp_min_c": 7.4,
      "temp_max_c": 16.2,
      "wind_max_ms": 5.2,
      "gust_max_ms": 7.8,
      "rain_mm": 0,
      "detail": "hourly",
      "score": null,
      "rating": null,
      "best_window": null
    },
    {
      "date": "2026-12-22",
      "sunrise_local": "2026-12-22T07:17:46-08:00",
      "sunset_local": "2026-12-22T16:57:14-08:00",
      "temp_min_c": 4.2,
      "temp_max_c": 16.2,
      "wind_max_ms": 4.8,
      "gust_max_ms": 7.8,
      "rain_mm": 0,
      "detail": "hourly",
      "score": 94,
      "rating": "excellent",
      "best_window": {
        "start_local": "2026-12-22T12:00:00-08:00",
        "end_local": "2026-12-22T16:00:00-08:00",
        "score": 94,
        "rating": "excellent",
        "avg_temp_c": 15.5,
        "max_wind_ms": 3.5,
        "rain_mm": 0,
        "lightning": "low"
      }
    }
  ],
  "hours": [
    {
      "ts": 1797894000,
      "local": "2026-12-21T15:00:00-08:00",
      "daylight": true,
      "rain_mm": 0,
      "wind_ms": 5.1,
      "gust_ms": 7.8,
      "feels_c": 14.7,
      "temp_c": 16.2,
      "fog_pct": 0,
      "lightning": "low",
      "humidity_pct": 74.2,
      "dew_point_c": 12.2,
      "wind_from_deg": 210,
      "rain_chance_pct": 10,
      "cloud_pct": 45.3,
      "uv_index": 1.2,
      "symbol": "partlycloudy_day",
      "score": 96,
      "limits": []
    },
    {
      "ts": 1797897600,
      "local": "2026-12-21T16:00:00-08:00",
      "daylight": false,
      "rain_mm": 0,
      "wind_ms": 5.2,
      "gust_ms": 7.8,
      "feels_c": 14.5,
      "temp_c": 16.1,
      "fog_pct": 0,
      "lightning": "low",
      "humidity_pct": 74.2,
      "dew_point_c": 12.1,
      "wind_from_deg": 210,
      "rain_chance_pct": 10,
      "cloud_pct": 45.3,
      "uv_index": 1.2,
      "symbol": "partlycloudy_day",
      "score": 95,
      "limits": []
    }
  ],
  "alerts": [],
  "alerts_coverage": "US National Weather Service",
  "note": "Planning aid, not a safety warning system. lightning is 'unknown' where the source gives no thunder data. Follow the course's own warnings.",
  "attribution": [
    "Based on data from MET Norway (api.met.no), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Scores and tee windows calculated by GridHub.",
    "Gusts, rain and thunder chance and alerts for US courses: US National Weather Service."
  ]
};

export const GOLF_BEST_EXAMPLE: Record<string, any> = {
  "date": "tomorrow (local to each course)",
  "units": "metric",
  "compared": 6,
  "results": [
    {
      "rank": 1,
      "id": "valderrama",
      "name": "Valderrama Golf Club",
      "country": "ES",
      "region": "europe",
      "date": "2026-12-23",
      "score": 93,
      "rating": "excellent",
      "detail": "hourly",
      "best_window": {
        "start_local": "2026-12-23T14:00:00+01:00",
        "end_local": "2026-12-23T18:00:00+01:00",
        "lightning": "unknown"
      },
      "temp_max_c": 15.5,
      "wind_max_ms": 4,
      "rain_mm": 0
    },
    {
      "rank": 2,
      "id": "marco-simone",
      "name": "Marco Simone Golf and Country Club",
      "country": "IT",
      "region": "europe",
      "date": "2026-12-23",
      "score": 85,
      "rating": "excellent",
      "detail": "hourly",
      "best_window": {
        "start_local": "2026-12-23T12:00:00+01:00",
        "end_local": "2026-12-23T16:00:00+01:00",
        "lightning": "unknown"
      },
      "temp_max_c": 13.8,
      "wind_max_ms": 5,
      "rain_mm": 0
    }
  ],
  "note": "Planning aid, not a safety warning system. lightning is 'unknown' where the source gives no thunder data. Follow the course's own warnings.",
  "attribution": [
    "Based on data from MET Norway (api.met.no), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Scores and tee windows calculated by GridHub.",
    "Gusts, rain and thunder chance and alerts for US courses: US National Weather Service."
  ]
};
