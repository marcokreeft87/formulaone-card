# FormulaOne Card

[![GH-release](https://img.shields.io/github/v/release/marcokreeft87/formulaone-card.svg?style=flat-square)](https://github.com/marcokreeft87/formulaone-card/releases)
[![GH-last-commit](https://img.shields.io/github/last-commit/marcokreeft87/formulaone-card.svg?style=flat-square)](https://github.com/marcokreeft87/formulaone-card/commits/master)
[![GH-code-size](https://img.shields.io/github/languages/code-size/marcokreeft87/formulaone-card.svg?color=red&style=flat-square)](https://github.com/marcokreeft87/formulaone-card)
[![hacs_badge](https://img.shields.io/badge/HACS-Default-41BDF5.svg?style=flat-square)](https://github.com/hacs/default)
[![Codecov Coverage](https://img.shields.io/codecov/c/github/marcokreeft87/formulaone-card/main.svg?style=flat-square)](https://codecov.io/gh/marcokreeft87/formulaone-card/)
[![CodeFactor](https://www.codefactor.io/repository/github/marcokreeft87/formulaone-card/badge?style=flat-square)](https://www.codefactor.io/repository/github/marcokreeft87/formulaone-card)

# This card just displays the data. Data related bugs will probably be closed immediately

Present the data of [Formula One]([https://ergast.com/mrd/](https://api.jolpi.ca/ergast/f1/)) in a pretty way

Watch a demo of the card by BeardedTinker!

[![Demo of BeardedTinker](https://img.youtube.com/vi/z7blY6D-Qmk/0.jpg)](https://www.youtube.com/watch?v=z7blY6D-Qmk)

## Installation

### HACS (recommended)

Make sure you have [HACS](https://hacs.xyz/) (Home Assistant Community Store) installed.
<br>
<sub>_HACS is a third party community store and is not included in Home Assistant out of the box._</sub>

Just click here to directly go to the repository in HACS and click "Download": [![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=marcokreeft87&repository=formulaone-card&category=plugin)

Or:

- Open HACS
- Go to "Frontend" section
- Click button with "+" icon
- Search for "formulaone-card"
- Click "Download" button and install repository in HACS

In both situations:

- _If u are using YAML mode then add this to your_ [Lovelace resources](https://my.home-assistant.io/redirect/lovelace_resources/)

  ```yaml
  url: /hacsfiles/formulaone-card/formulaone-card.js
  type: module
  ```

- Refresh your browser

### Manual install

Manually download [formulaone-card.js](https://raw.githubusercontent.com/marcokreeft87/formulaone-card/master/formulaone-card.js) and add it
to your `<config>/www/` folder and add the following to the `configuration.yaml` file:

```yaml
lovelace:
  resources:
    - url: /local/formulaone-card.js
      type: module
```

The above configuration can be managed directly in the Configuration -> Lovelace Dashboards -> Resources panel when not using YAML mode,
or added by clicking the "Add to lovelace" button on the HACS dashboard after installing the plugin.

> [!TIP]
> If you don't want to use the data from the Jolpi API directy but want to use a Home Assistant integration instead. Use [F1 sensor](https://github.com/Nicxe/f1_sensor)

## Configuration

| Name              | Type          | Default                             | Description                                      |
| ----------------- | ------------- | ----------------------------------- | ------------------------------------------------ |
| type              | string        | **Required**                        | `custom:formulaonecard`                          |
| source            | string        | 'jolpi'    |  The source you want to use for the card (jolpi/f1sensor). You will have to set the entity |
| entity            | string        |            | Only required when using source: f1sensor. Set it to the entity that contains the data needed for the card. So for example when using driver_standings use entity: sensor.f1_driver_standings |
| api_base_url      | string        | `https://api.jolpi.ca/ergast/f1` | Base URL for a Jolpica/Ergast-compatible API or proxy, without an endpoint |
| card_type         | string        | **Required**                        | The type of card you want to display (driver_standings,constructor_standings,next_race,schedule,last_result,results,countdown)            |
| title             | string        |                                     | The header of the card ( hidden when null or empty)            |
| date_locale       | string        |                                     | Override the locale used for the date and time formatting. [Available options listed here](https://www.w3.org/International/O-charset-lang.html)|
| image_clickable   | boolean       | `false`                             | Click on image leads to wikipedia, or not   |
| show_carnumber    | boolean       | `false`                             | Show the number of the car   |
| clip_team_names   | boolean       | `false`                             | Remove trailing F1 Team or Team from displayed team names |
| show_raceinfo     | boolean       | `false`                             | Show the info of the race in the countdown and next_race card |
| hide_tracklayout  | boolean       | `false`                             | Hide the track layout image in the card |
| hide_racedatetimes | boolean       | `false`                        | Hide the race information (dates and times of the qualifications/race/sprint) in the card |
| f1_font           | boolean       | `false`                             | Use the official F1 font for headers |
| location_clickable| boolean       | `false`                             | Click on the location leads to wikipedia   |
| previous_race     | enum          |                           |   Hide/strikethrough or make the past races italic options are (hide, strikethrough or italic) |
| standings         | object        |                                     | Configuration for the driver standings card     |
| translations      | dictionary    |  _[translations](#translations)_          | Dictionary to override the default translation  |
| actions           | object        |  _[Actions](#actions)_                                    | The tap, double tap or hold actions set on the image of the countdown, last_result, results, qualifying_results and next-race cards |
| row_limit         | number        |                                     | Limit the schedule, results, last_result, driver_standings and constructor_standings to this amount of row |
| countdown_type    | string or array | 'race'                              | Set the event to countdown to (race,qualifying,practice1,practice2,practice3,sprint,sprint_qualifying) |
| show_weather      | boolean       | `false`                             | Show the _[weather forecast](#Forecast)_ of the upcoming race |
| next_race_delay   | number        |                                     | Delay (in hours) before the card switches to the next race |
| show_lastyears_result | boolean   | `false`                             | Show the winner of last year (next_race, countdown) |
| only_show_date    | boolean       | `false`                             | Show the date of the next race (next_race)          |
| tabs_order        | array         |'results', 'qualifying', 'sprint'    | Determine the order of the tabs (result)    |
| show_refresh      | boolean       |`false`                              | Show the refresh button (top right)    |
| next_race_display | enum          |`date`                               | Show the date, time or both for the next race (date,time,datetime)    |
| show_event_details | boolean      |`false`                              | Show the date of the next event (countdown) |
| countdown_format | string         | d h m s                             | Determine which parts of the countdown is displayed, d (days), h (hours), m (minutes) or s (seconds) |

### Home Assistant server-side requests

If Jolpica blocks browser requests with a Cloudflare challenge, configure Home
Assistant's built-in REST command to make requests with an identifying
User-Agent. Add the following to `configuration.yaml` (if `rest_command` already
exists, add only the command beneath it):

```yaml
rest_command:
  formulaone_card_jolpica:
    url: >-
      https://api.jolpi.ca/ergast/f1/{{ endpoint if endpoint is defined and endpoint is match('^[A-Za-z0-9_/]+[.]json([?]limit=200)?$') else 'invalid.json' }}
    method: GET
    headers:
      User-Agent: "formulaone-card/1.14.12"
      Accept: "application/json"
```

Restart Home Assistant and refresh the browser. The card automatically uses
`rest_command.formulaone_card_jolpica` when available; no per-card change is
needed. Keep the User-Agent version up to date when upgrading the card. Home
Assistant must be able to reach Jolpica and the dashboard user must be allowed
to call the REST command. A server-side request cannot guarantee access if
Jolpica also blocks the Home Assistant server.

#### Diagnosing continued 403 responses

The challenge may depend on the network's public IP or request rate, not only
the User-Agent. Compare the same endpoint (for example,
`https://api.jolpi.ca/ergast/f1/current.json`) from the browser's Network
panel, from a command-line client on the Home Assistant host, and from another
network. Check whether each response is JSON or a Cloudflare challenge, along
with its HTTP status and response headers. If it only fails from one network,
that network's egress IP or traffic pattern is a likely factor; the REST
command does not change Home Assistant's egress IP. If requests fail from all
networks, compare the response details and request headers before concluding
that IP reputation is the cause. Avoid assuming that changing the User-Agent
or rotating IPs will bypass a Cloudflare challenge.

Without this command, the card continues to request Jolpica directly from the
browser, which may be blocked. Alternatively, `api_base_url` points a card to
your own Jolpica-compatible server or proxy and takes precedence over the REST
command. The browser must be able to reach it, and a cross-origin server must
allow CORS. An HTTPS dashboard also requires an HTTPS endpoint (or a same-origin
path). The proxy must handle upstream User-Agent requirements and must have
working access to Jolpica; the card cannot set the browser's User-Agent or
change the proxy's egress IP. This option must be set on each card. Both methods
also apply to historical results and season selectors with `source: f1sensor`.

```yaml
type: custom:formulaone-card
card_type: schedule
api_base_url: https://your-server.example/ergast/f1
```

Team name clipping is opt-in. Set `clip_team_names: true` to remove only trailing
`F1 Team` or `Team` (case-insensitive) in standings, results, and last year's
winner. For example, `Alpine F1 Team` becomes `Alpine`. Underlying data and team
logos remain unchanged; omitting this option or setting it to `false` preserves
the original names.

```yaml
type: custom:formulaonecard
card_type: constructor_standings
clip_team_names: true
```

### Actions

This card supports all the default HA actions, except from more-info and toggle. See [Lovelace Actions](https://www.home-assistant.io/lovelace/actions/)
for more detailed descriptions and examples.

| Name            | Type        | Default      | Description                                                                                |
| --------------- | ----------- | ------------ | ------------------------------------------------------------------------------------------ |
| action          | string      | **Required** | `call-service`, `url`, `navigate`, `fire-dom-event`, `none`         |
| service         | string      |              | Service to call when `action` is `call-service`                                            |
| service_data    | object      |              | Optional data to include when `action` is `call-service`                                   |
| url_path        | string      |              | URL to open when `action` is `url`                                                         |
| navigation_path | string      |              | Path to navigate to when `action` is `navigate`                                            |
| confirmation    | bool/object | `false`      | Enable confirmation dialog                                                                 |
| haptic          | string      | `none`       | Haptic feedback (`success`, `warning`, `failure`, `light`, `medium`, `heavy`, `selection`) |

Actions example:

```yaml
type: custom:formulaone-card
card_type: next_race
show_raceinfo: true
actions:
  tap_action:
    action: navigate
    navigation_path: /lovelace/overview

```

## Example configurations

### Next race

```yaml
type: custom:formulaone-card
card_type: next_race
title: Next Race
date_locale: nl
image_clickable: false
```

![image](https://user-images.githubusercontent.com/10223677/194120592-3df715bc-888d-460b-8743-ec1ab6017b96.png)

### Constructor standings

```yaml
type: custom:formulaone-card
card_type: constructor_standings
title: Constructor Standings
```

![image](https://user-images.githubusercontent.com/10223677/194120698-b981aac2-8678-4f35-afc9-ca6bb8514566.png)

```yaml
type: custom:formulaone-card
card_type: constructor_standings
title: Constructor Standings
standings:
  show_teamlogo: true
```

![image](https://user-images.githubusercontent.com/10223677/213992061-91ade5f2-68bb-4572-84a1-5d5cf38e0645.png)

### Driver standings

```yaml
type: custom:formulaone-card
card_type: driver_standings
title: Driver Standings

```

![image](https://user-images.githubusercontent.com/10223677/194120796-28532a9d-a62d-44bb-8cb8-403bfa434a8b.png)

This card can also show the flags and team names of the driver:

```yaml
type: custom:formulaone-card
card_type: driver_standings
title: Driver Standings
standings:
  show_flag: true
  show_team: true
  show_teamlogo: true
  
```

### Schedule

```yaml
type: custom:formulaone-card
card_type: schedule
title: Schedule
date_locale: nl

```

![image](https://user-images.githubusercontent.com/10223677/194120864-be0db0e9-dd0b-42aa-8829-d094c23ef0a5.png)

This card can also show the flags of the countries of the tracks:

```yaml
type: custom:formulaone-card
card_type: schedule
standings:
  show_flag: true

```

### Last results

```yaml
type: custom:formulaone-card
card_type: last_result
title: Last Result

```

![image](https://user-images.githubusercontent.com/10223677/194120925-5fc6c1a7-8b2a-4c58-b89c-d0316d70efe9.png)

### Results

```yaml
type: custom:formulaone-card
card_type: results
title: Results
```

![image](https://user-images.githubusercontent.com/10223677/216916869-4d2dc991-3429-45f8-b286-0b08d538031f.png)

This card can also show the flags and team names of the driver, alongside the logo of the teams:

```yaml
type: custom:formulaone-card
card_type: results
title: Results
standings:
  show_flag: true
  show_team: true
  show_teamlogo: true
  
```

### Countdown

```yaml
type: custom:formulaone-card
card_type: countdown
```

![image](https://user-images.githubusercontent.com/10223677/213435405-fdb2ff7c-3364-43d5-80b0-0f253d9b60c8.png)

```yaml
type: custom:formulaone-card
card_type: countdown
f1_font: true
```

![image](https://user-images.githubusercontent.com/10223677/215340692-898a03ef-2f66-46fd-92da-6e842d413500.png)

```yaml
type: custom:formulaone-card
card_type: countdown
f1_font: true
show_raceinfo: false
countdown_type:
  - practice1
  - practice2
  - practice3
  - qualifying
  - sprint
  - race
```

![Screenshot 2025-04-29 095323](https://github.com/user-attachments/assets/600c239d-a20a-4cb7-997d-99a103b237e8)

## Icons

The following icons can be altered.

| Card type(s)                        | Key           | Default value                       |
| ----------------------------------- | ------------- | ----------------------------------- |
| results                             | results       | mdi:trophy                          |
| results                             | qualifying    | mdi:timer-outline                   |
| results                             | sprint        | mdi:flag-checkered                  |


## Standings

The display options for the standings can be altered


| Name                     | Type          | Default                             | Description                                      |
| ------------------       | ------------- | ----------------------------------- | ------------------------------------------------ |
| show_team                | boolean       | `true`                              | Hide or show the team name                       |
| show_flag                | boolean       | `true`                              | Hide or show the country flag                    |
| show_teamlogo            | boolean       | `true`                              | Hide or show the team logo                       |
| hide_season_selector     | boolean       | `false`                              | Hide or show the season selector                     |

## Translations

The following texts can be translated or altered.

| Card type(s) | Key | Default value |
| ----------------------------------- | ------------- | ----------------------------------- |
| next_race, schedule | date | 'Date' |
| next_race, countdown | practice1 | 'Practice 1' |
| next_race, countdown | practice2 | 'Practice 2' |
| next_race, countdown | practice3 | 'Practice 3' |
| next_race, countdown | race | 'Race' |
| schedule | round | 'Race' |
| next_race, countdown | racename | 'Race name' |
| next_race, countdown | circuitname | 'Circuit name' |
| next_race, countdown, schedule | location' | 'Location' |
| next_race, countdown | city | 'City' |
| next_race, countdown | sprint | 'Sprint' |
| next_race, countdown | qualifying | 'Qualifying' |
| next_race, countdown | sprint_qualifying : 'Sprint Qualifying' |
| next_race, countdown, schedule | endofseason | 'Season is over. See you next year!' |
| constructor_standings | constructor | 'Constructor' |
| constructor_standings, driver_standings, last_result | points | 'Pts' |
| constructor_standings, driver_standings | wins | 'Wins' |
| driver_standings, results | team | 'Team' |
| driver_standings, last_result, results | driver | 'Driver' |
| last_result | grid | 'Grid' |
| last_result | status | 'Status' |
| schedule | time | 'Time' |
| results | raceheader | 'Race' |
| results | seasonheader | 'Season' |
| results, driver_standings, constructor_standings | selectseason | 'Select season' |
| results | selectrace | 'Select race' |
| results | noresults | 'Please select a race thats already been run' |
| countdown | days | 'd' |
| countdown | hours | 'h' |
| countdown | minutes | 'm' |
| countdown | seconds | 's' |
| countdown | until | 'Until' |
| constructor_standings, driver_standings | no_standings | 'No standings available yet' |

Example:

```yaml
type: custom:formulaone-card
card_type: next_race
title: Next Race
date_locale: nl
image_clickable: true
translations: 
  'date' : 'Date'  
  'practice1' : 'Practice 1'
  'practice2' : 'Practice 2'
  'practice3' : 'Practice 3'
  'race' : 'Race'
  'racename' : 'Race name'
  'circuitname' : 'Circuit name'
  'location' : 'Location'
  'racetime' : 'Race'
  'sprint' : 'Sprint'
  'qualifying' : 'Qualifying'
  'endofseason' : 'Season is over. See you next year!!'

```

## Result card status translation

You can translate the status of the result and last_result card. But only the status column.
It works the same way as the other translations.

The possible values for the status column are:

Here are all possible values for the status property with their default translation:

```yaml
'Finished' : 'Finished',
'+1 Lap' : '+1 Lap',
'Engine' : 'Engine',
'+2 Laps' : '+2 Laps',
'Accident' : 'Accident',
'Collision' : 'Collision',
'Gearbox' : 'Gearbox',
'Spun off' : 'Spun off',
'+3 Laps' : '+3 Laps',
'Suspension' : 'Suspension',
'+4 Laps' : '+4 Laps',
'Transmission' : 'Transmission',
'Electrical' : 'Electrical',
'Brakes' : 'Brakes',
'Withdrew' : 'Withdrew',
'+5 Laps' : '+5 Laps',
'Clutch' : 'Clutch',
'Lapped' : 'Lapped',
'Retired' : 'Retired',
'Not classified' : 'Not classified',
'Fuel system' : 'Fuel system',
'+6 Laps' : '+6 Laps',
'Disqualified' : 'Disqualified',
'Turbo' : 'Turbo',
'Hydraulics' : 'Hydraulics',
'Overheating' : 'Overheating',
'Ignition' : 'Ignition',
'Oil leak' : 'Oil leak',
'Throttle' : 'Throttle',
'Out of fuel' : 'Out of fuel'
```

## Weather forecast

For this feature to work you have to get an API key [here](https://www.visualcrossing.com/sign-up) or use [F1 sensor](https://github.com/Nicxe/f1_sensor)

```yaml
show_weather: true
weather_options:
  source: visualcrossing or f1sensor
  unit: metric
  api_key: [YOUR API KEY HERE]
  entity: [f1sensor entity]
```
