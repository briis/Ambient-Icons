# Ambient Icons

Animated, state-aware icons for Home Assistant. A candle flickers when the light is on, an alarm clock rings while it is active, a power gauge moves with the wattage and a battery shows whether it is charging or discharging.

Version 2.10.0 ships 101 icons in one JavaScript file with no dependencies. See the [CHANGELOG](CHANGELOG.md) for what changed.

![All Ambient Icons](images/overview.png)

## Made to go with Animara

I use the animated icons from [Animara](https://animara.io/) in my own Home Assistant, and I bought their icon pack because I like it a lot. Credit for the look goes to them: the soft, semi-realistic style, the way the icons come alive with the state of a device, and the idea of letting the artwork replace the round icon background in tile cards.

Animara does not cover everything in my home, so I drew the icons I was missing to match their style, so the two packs look like one set on the same dashboard. All artwork here is my own, and nothing is copied from Animara. I add new icons whenever I need one that Animara doesn't have, so the collection follows my own setup and keeps growing.

Ambient Icons works fine without Animara, but if you like the look, take a look at their pack. This project is not affiliated with or endorsed by Animara.

## Installation

### Marketplace (recommended)

1. In Home Assistant, open **Settings → Marketplace**, open the menu (⋮) and choose **Add from link** (custom repository).
2. Paste `https://github.com/briis/Ambient-Icons` and choose the type **Dashboard**.
3. Find **Ambient Icons** and select **Download**.
4. Reload the browser with Ctrl+Shift+R (Cmd+Shift+R on a Mac).

The Marketplace registers the dashboard resource for you and offers updates when a new version is released.

### Manual

1. Copy `ambient-icons.js` to `/config/www/ambient-icons/` on your Home Assistant server.
2. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**:
   - URL: `/local/ambient-icons/ambient-icons.js?v=2.10.0`
   - Type: **JavaScript module**
3. Reload the browser with Ctrl+Shift+R.

Bump the `?v=` number whenever you replace the file, so browsers fetch the new version.

### Load the icons on every page (needed for the icon picker)

Home Assistant loads dashboard resources only when a dashboard is open. On the settings pages, for example the entity settings dialog, the `ambient:` icons are then missing from the icon picker and show as blank. To load them everywhere, add the file as an extra frontend module in `configuration.yaml` and restart Home Assistant:

```yaml
frontend:
  extra_module_url:
    - /hacsfiles/Ambient-Icons/ambient-icons.js
```

Use the `/hacsfiles/` path, not `/local/community/`. Both point to the same file, but browsers may keep a `/local/` file in their cache for up to a month, so the icon picker can go on showing the old icon list after an update. Files under `/hacsfiles/` are checked for a newer version on each load. Leave out `?v=`, so you never have to edit this line or restart after an update. From version 2.8.1 the file also checks itself: once per page load it asks the server for the current file (usually a cheap "not modified" answer), and if the server has a newer version than the copy that is running, it loads that version and lets it take over. So an old copy in the browser cache no longer keeps the new icons away after an update.

For a manual install, use `/local/ambient-icons/ambient-icons.js?v=2.10.0` and raise the `?v=` number after each update.

Keep the dashboard resource as well. When the file is loaded twice, the newest copy takes over and older copies step aside, so a copy the browser still has cached from before an update does no harm. The icon picker builds its list once per page load, so reload the browser (Ctrl+Shift+R) after the restart.

## Usage

### As an entity or card icon

Use `ambient:<name>` as the icon, either on the entity (Settings → Entities → Icon) or on a card:

```yaml
type: tile
entity: light.living_room_candles
icon: ambient:candle
```

On dashboards the icon is animated in tile cards, Mushroom cards, entity rows and badges, without the round icon background. They are also animated on the device and area pages under Settings, in the more-info dialog, including the member list of a light group, and in browser_mod pop-ups. Card editors, entity settings and the icon picker show a static silhouette.

Weather entities get the animated art too, with no setup. In a weather entity's more-info dialog and in the built-in weather forecast card, the big condition picture and every forecast picture are replaced by the `weather-*` art (night forecasts show the moon), and the pressure, humidity, wind and visibility rows of the dialog get `barometer`, `humidity`, `anemometer` and `visibility`, which follow the values.

To keep Home Assistant's own pictures on weather cards while using the icons everywhere else, add `?weather-cards=off` to the file's address in `extra_module_url`, restart Home Assistant and reload the browser:

```yaml
frontend:
  extra_module_url:
    - /hacsfiles/Ambient-Icons/ambient-icons.js?weather-cards=off
```

The same option works on a dashboard resource's URL. A theme can also turn it off with the variable `ambient-weather-cards: "off"`.

To drive an icon from another entity's state, add `@entity_id`, for example `ambient:candle@light.dining_candles`.

### As a card

```yaml
type: custom:ambient-icon-card
entity: light.living_room_candles
icon: candle
layout: tile   # tile, big or bare
```

The glow colour follows the light's colour. Set it yourself with the card's `color` option or the CSS variable `--mh-color`.

For `power-price` you can use fixed price limits instead of the relative colours. Give three limits for amber, red and purple:

```yaml
type: custom:ambient-icon-card
entity: sensor.electricity_price
icon: power-price
thresholds: [1.5, 2.5, 3.5]
```

`ev-battery` finds out by itself whether the car is charging, from another entity on the same car (see below). If that doesn't work for your car, name the entity with `charging_entity`:

```yaml
type: custom:ambient-icon-card
entity: sensor.my_car_state_of_charge
icon: ev-battery
charging_entity: binary_sensor.my_car_charging
```

## Icons

| Group | Icons |
|---|---|
| Lights and mornings | `candle`, `wall-spot`, `wall-spots`, `alarm-clock`, `sunrise`, `morning-coffee` |
| Sensors | `lux-sensor`, `signal` |
| Electricity price | `power-price`, `power-price-min`, `power-price-max` |
| Security | `security`, `attention`, `doorbell`, `co-alarm`, `alarm-light`, `gateway`, `restart`, `tamper` |
| Solar and grid | `solar-power`, `solar-energy`, `cloud-cover`, `grid`, `grid-import`, `grid-export`, `inverter` |
| Measurements | `power`, `voltage`, `load`, `current`, `frequency`, `energy` |
| Consumption | `consumption`, `consumption-energy`, `money-in`, `money-out` |
| Battery | `battery-power`, `battery-charge`, `battery-discharge`, `battery-cycles`, `battery-capacity` |
| Vehicles and charging | `ev-battery`, `ev-charger`, `price-tag`, `schedule`, `schedule-cancel`, `start-button`, `stop-button` |
| Christmas | `christmas-wreath`, `string-lights` |
| Rooms and areas | `room-living`, `room-kitchen`, `room-bedroom`, `room-kids`, `room-guest`, `room-office`, `room-office-alt`, `room-bathroom`, `room-toilet`, `room-hallway`, `room-utility`, `room-pantry`, `room-closet`, `room-attic`, `room-shed`, `room-garden`, `room-driveway` |
| Weather | `weather` (follows the state), `weather-sunny`, `weather-clear-night`, `weather-partlycloudy`, `weather-cloudy`, `weather-fog`, `weather-rainy`, `weather-pouring`, `weather-snowy`, `weather-snowy-rainy`, `weather-hail`, `weather-lightning`, `weather-lightning-rainy`, `weather-windy`, `weather-windy-variant`, `weather-exceptional`, `weather-partlycloudy-night` |
| Weather station | `barometer` (needle at the pressure, 960–1050 hPa), `pressure-trend` (rising, falling or steady, from text such as rising or stiger, or a numeric change), `anemometer` and `wind-gust` (cups spin with the wind speed in m/s, km/h, mph or kn), `wind-direction` (vane turns to the degrees or N, NE …), `windsock` (Beaufort 0–12), `uv-index` (WHO colours), `solar-radiation` (W/m²), `rain-gauge` (fills with mm), `rain-rate` (mm/h), `rain-chance` (umbrella opens with the %), `lightning` (flashes while strikes are counted or one was seen in the last hour), `lightning-distance` (red under 10 km, amber under 25 km), `particulate` (PM2.5 or PM10 in µg/m³, WHO bands), `visibility` (binoculars; the hills fade into fog below 10 km), `humidity` (a drop that fills with the %, amber rim below 30 %, condensation above 70 %), `air-quality` (US AQI bands for device class `aqi`; a whole number 1–6 without a device class is read as a level, such as CAQI 1–5) |

## How states are read

- Switches, lights, scripts and binary sensors: `on` animates, `off` rests.
- Power, voltage, current, lux and similar sensors: the numeric state and its unit.
- `security`: alarm panel states (disarmed, armed home, armed away, pending, triggered).
- `attention`: a count; it wiggles when the count is above zero.
- `battery-power`: positive means charging. `grid`: positive means importing from the grid.
- `power-price`: the colour shows where the current price sits within today's prices, so it works in any country and currency:
  green = cheapest third, amber = middle third, red = most expensive third, purple = the day's top 10 %.
  The icon reads the day's prices from the sensor's attributes: a list named `prices`, `today`, `raw_today`, `today_prices`, `prices_today` or `forecast` (numbers, or objects with `price`/`value` and optionally `start`, as Nordpool, Energi Data Service and Strømligning provide), or `min_price`/`max_price` (as Tibber provides). A sensor without these shows a neutral grey tag.
- `power-price-min` and `power-price-max` are always green and red.
- `ev-battery`: the state of charge in percent fills the gauge; red up to 20 %, amber up to 50 %, green above. While charging, a bolt pulses over the gauge and the charge cable is plugged in. Charging is read from the card's `charging_entity`, a `charging` attribute, or another entity on the same device: a binary sensor with device class `battery_charging` or `charg` in its id (such as Mercedes `charging_active`), or a sensor whose id ends in `charging` or `charging_status` with the state `charging` (such as FordPass `elvehcharging`).
- `ev-charger`: reads the charger's state text, so it works with Zaptec (`connected_charging`, `connected_finished` …), Easee, OCPP and plain on/off sensors. Charging: the cable runs to the car, the LED ring pulses green and a bolt badge flashes. Scheduled or delayed: blue, with a clock badge. Finished or complete: a green tick. Disconnected, unplugged, available or off: the cable hangs in its holster and the LED dims. Anything else (connected, waiting, requesting) shows as ready, amber.
- `price-tag`: a number above zero makes the coins hop and the tag glow.
- `schedule`, `schedule-cancel`: `on` sweeps the minute hand and lights the halo.
- `start-button`: the bolt flashes now and then. `stop-button`: `on` makes it glow. Both suit button and switch entities.
- `room-*`: a room has no state of its own. As an area icon, or anywhere without an entity, the room rests with a faint breathing glow. On an entity, `on`, `occupied`, `detected`, `home`, `playing` and similar states (or a number above zero, such as a person count) light the room and start its detail: steam from the pot, bubbles in the tub, a spinning drum, swaying coats or leaves, a glowing screen. `off` dims it. Good entities to put a room icon on are the room's light group, an occupancy sensor or a media player. To tie an area's icon to an entity, use `@`, for example `ambient:room-kitchen@binary_sensor.kitchen_occupancy`.
- `weather`: shows the weather entity's state (`sunny`, `clear-night`, `partlycloudy`, `cloudy`, `fog`, `rainy`, `pouring`, `snowy`, `snowy-rainy`, `hail`, `lightning`, `lightning-rainy`, `windy`, `windy-variant`, `exceptional`), animated: falling rain and snow, flashing lightning, drifting clouds and fog, turning sun rays. `weather-<state>` always shows that one state, for example on a forecast sensor or a template.

## License

MIT, see [LICENSE](LICENSE). All artwork is original.
