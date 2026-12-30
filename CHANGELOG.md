# Changelog

All notable changes to Ambient Icons are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [2.10.0] - 2026-12-30

### Added
- Options on the file's address. `?weather-cards=off` on the `extra_module_url` line (or a dashboard resource) keeps Home Assistant's own pictures on weather cards, with no theme needed. The self-update in 2.8.1 keeps the options when it loads a newer version.

### Changed
- `wall-spots` now shows the two lamps one behind the other, offset like a pair on a wall, in place of the mirrored pair. The silhouette in the icon picker matches.

## [2.9.1] - 2026-12-27

### Added
- New icon `visibility` (binoculars; the view fades into fog as visibility drops). The visibility row in the weather dialog uses it.
- The theme variable `ambient-weather-cards: "off"` turns the weather card art off and keeps Home Assistant's own pictures there, while the icons keep working everywhere else.

### Fixed
- The pressure, humidity and wind rows in the weather dialog keep the same indent as Home Assistant's own icons.

## [2.9.0] - 2026-12-27

### Added
- The weather entity's more-info dialog and the built-in weather forecast card show the animated weather art in place of Home Assistant's own pictures, for the current weather and for every forecast day or hour. Night forecasts show the moon.
- In that dialog, the pressure, humidity and wind rows get the animated `barometer`, `humidity` and `anemometer`, which follow the values.
- New icons: `humidity` (a drop that fills with the relative humidity) and `weather-partlycloudy-night`.

## [2.8.1] - 2026-12-27

### Fixed
- After an update, a browser could keep running the old cached copy when the file is loaded without `?v=` (for example through `extra_module_url`), so new icons did not show. The file now checks the server once per page load and loads the newer version itself when there is one.
- The version in the file's header comment is correct again.

## [2.8.0] - 2026-12-27

### Added
- 15 weather station icons: `barometer`, `pressure-trend`, `anemometer`, `wind-gust`, `wind-direction`, `windsock`, `uv-index`, `solar-radiation`, `rain-gauge`, `rain-rate`, `rain-chance`, `lightning`, `lightning-distance`, `particulate` and `air-quality`. Each follows its sensor's value: the barometer needle and wind vane turn, the anemometer spins with the wind, the rain gauge fills, and UV, lightning distance, particulates and air quality change colour by band.

## [2.7.1] - 2026-12-24

### Changed
- Icons are also animated on the device and area pages under Settings, for example in a device's controls and sensors.

## [2.7.0] - 2026-12-19

### Changed
- Icons are now animated in the more-info dialog too, for example in a light group's list of members, and in browser_mod pop-ups. Card editors, entity settings and the icon picker still show the flat silhouette.

## [2.6.1] - 2026-12-17

### Changed
- `wall-spots` no longer shows a headboard, so it fits any pair of wall spots. The two lamps are drawn larger.

## [2.6.0] - 2026-12-17

### Added
- `wall-spot`: a matt black fluted wall spot on a round plate with brass screws and a brass arm. When on, the lens glows and a soft cone of light falls down the wall, in the light's own colour.
- `wall-spots`: two wall spots as a group, either side of an upholstered headboard, for a light group of bedside lamps.
- Both have flat silhouettes for the icon picker and search keywords.

## [2.5.0] - 2026-12-15

### Added
- 17 room and area icons, all named `room-…`: `room-living`, `room-kitchen`, `room-bedroom`, `room-kids`, `room-guest`, `room-office`, `room-office-alt` (a tinkerer's office with two screens, a circuit board, a soldering iron and a blinking computer), `room-bathroom`, `room-toilet`, `room-hallway`, `room-utility`, `room-pantry`, `room-closet`, `room-attic`, `room-shed`, `room-garden` and `room-driveway`.
  - Without an entity, for example as an area icon, a room rests with a faint breathing glow.
  - On an entity, `on`, `occupied`, `home`, `playing` and similar states light the room and start its own detail animation; `off` dims it.
- 16 weather icons: `weather` follows a weather entity's state, and `weather-<state>` shows one state, for all 15 Home Assistant weather conditions. Rain and snow fall, lightning flashes, clouds and fog drift and the sun's rays turn.
- All new icons have flat silhouettes for the icon picker and search keywords.

### Changed
- Icons that make sense without a state (rooms and weather) are now animated where no entity is known, such as area icons on dashboards.

## [2.4.0] - 2026-12-14

### Added
- Six EV charging icons, first drawn for the Zaptec charger card:
  - `ev-charger`: a wall charger with an LED ring, a cable and a state badge. It shows charging, scheduled, ready, finished and disconnected, read from the charger's state text (Zaptec, Easee, OCPP or on/off).
  - `price-tag`: a price tag with a stack of coins, for the cost of a charge or any price. The coins hop while the value is above zero.
  - `schedule` and `schedule-cancel`: a wall clock with a go badge or a red cross. The minute hand sweeps while the entity is on.
  - `start-button` and `stop-button`: big green and red enamel push buttons.
- All six have flat silhouettes for places where the animated art is not shown, and search keywords for the icon picker.

## [2.3.0] - 2026-12-13

### Added
- `ev-battery`: a car with a battery gauge that fills with the state of charge, red up to 20 %, amber up to 50 % and green above. While the car charges, a bolt pulses, light sweeps over the gauge and the charge cable is plugged in.
- Charging is detected from another entity on the same car, or from the card's new `charging_entity` option.

### Fixed
- `ambient-icon-card` showed the Danish text "Ikke fundet" for a missing entity; it now says "Not found".

### Documentation
- README credits [Animara](https://animara.io/), whose icon style these icons are made to match.
- The `extra_module_url` example uses `/hacsfiles/Ambient-Icons/ambient-icons.js`, so the icon picker shows new icons after an update instead of a cached list.

## [2.2.0] - 2026-12-13

### Added
- `christmas-wreath`: a fir wreath with a red bow and coloured bulbs.
- `string-lights`: coloured bulbs draped along the roof of a house.
- Both show unlit bulbs when off, and glowing bulbs that twinkle out of step when on. Use them on a light, switch or plug.

## [2.1.1] - 2026-12-13

### Fixed
- When the file is loaded twice, for example as a dashboard resource and through `frontend: extra_module_url`, the newest version now takes over, even when the other copy is an older one from the browser cache. Older or equal copies step aside, and cards and icons already drawn by an older copy are redrawn with the new artwork.

### Documentation
- README explains how to load the icons on every page with `frontend: extra_module_url`, so they appear in the icon picker on settings pages.
- The `extra_module_url` line no longer needs a `?v=` version, so it does not have to be edited or Home Assistant restarted after an update.

## [2.1.0] - 2026-12-13

### Changed
- `power-price` now colours the tag by where the current price sits within today's prices, so it works in any country and currency: green for the cheapest third, amber for the middle third, red for the most expensive third and purple for the day's top 10 %.
- Today's prices are read from the sensor's attributes: a list named `prices`, `today`, `raw_today`, `today_prices`, `prices_today` or `forecast`, or `min_price`/`max_price`. Lists with timestamps are limited to today.
- A price sensor without any of these attributes shows a neutral grey tag, where earlier versions used fixed Danish thresholds.

### Added
- `thresholds` option on `ambient-icon-card` for fixed price limits, for example `thresholds: [1.5, 2.5, 3.5]`.

## 2.0.0 - 2026-12-13

Renamed and prepared for public release (not published separately).

### Added
- 39 animated, state-aware icons: candle, lux sensor, alarm clock, sunrise, morning coffee, electricity price (now, min, max), security, attention, solar power and energy, power, voltage, load, current, frequency, grid (import, export), consumption, battery (power, charge, discharge, cycles, capacity), money in and out, inverter, cloud cover, energy meter, doorbell, CO alarm, alarm light, gateway, signal, restart and tamper.
- `ambient:<name>` icon set. On dashboards the icons are animated in tile cards, Mushroom cards, entity rows and badges, without the round icon background. `ambient:<name>@entity_id` drives an icon from another entity.
- `custom:ambient-icon-card` with `tile`, `big` and `bare` layouts, a tap action and a glow colour option.
- `hacs.json` for installation through the Home Assistant Marketplace.
- MIT license.

[2.10.0]: https://github.com/briis/Ambient-Icons/releases/tag/v2.10.0
[2.9.1]: https://github.com/briis/Ambient-Icons/releases/tag/v2.9.1
[2.9.0]: https://github.com/briis/Ambient-Icons/releases/tag/v2.9.0
[2.8.1]: https://github.com/briis/Ambient-Icons/releases/tag/v2.8.1
[2.8.0]: https://github.com/briis/Ambient-Icons/releases/tag/v2.8.0
[2.7.1]: https://github.com/briis/Ambient-Icons/releases/tag/v2.7.1
[2.7.0]: https://github.com/briis/Ambient-Icons/releases/tag/v2.7.0
[2.6.1]: https://github.com/briis/Ambient-Icons/releases/tag/v2.6.1
[2.6.0]: https://github.com/briis/Ambient-Icons/releases/tag/v2.6.0
[2.5.0]: https://github.com/briis/Ambient-Icons/releases/tag/v2.5.0
[2.4.0]: https://github.com/briis/Ambient-Icons/releases/tag/v2.4.0
[2.3.0]: https://github.com/briis/Ambient-Icons/releases/tag/v2.3.0
[2.2.0]: https://github.com/briis/Ambient-Icons/releases/tag/v2.2.0
[2.1.1]: https://github.com/briis/Ambient-Icons/releases/tag/v2.1.1
[2.1.0]: https://github.com/briis/Ambient-Icons/releases/tag/v2.1.0
