# Install the card for testing

## Update an existing HACS installation

Open **HACS → EV Garage Card → ⋮** and choose **Update information**, then **Redownload**. Choose the default branch if HACS offers a version selector. Reload the dashboard after downloading.

## Test the bundle manually

Use an isolated Home Assistant instance for the pilot. Copy the built `dist/ev-garage-card.js` to `/config/www/ev-garage-card.js`, then add `/local/ev-garage-card.js` as a **JavaScript module** under **Settings → Dashboards → ⋮ → Resources**. Use only one EV Garage Card resource in that instance so the older preview cannot register the same custom element first.

On a test dashboard, add a Manual card and start with a single [SOC entity mapping](configuration.md). Compare the tile and bar with the current value in **Developer Tools → States**. Additional entity mappings can be added independently.

## Add the HACS custom repository

1. In Home Assistant, open HACS and choose **⋮ → Custom repositories**.
2. Enter `https://github.com/Marc-dApice/ev-garage-card`, select **Dashboard**, and select **Add**.
3. Open **EV Garage Card** in HACS and select **Download**. The preview is distributed from the default branch.
4. On a test dashboard, add a **Manual** card with this YAML and replace the example sensor with your own.

```yaml
type: custom:ev-garage-card
entities:
  vehicle_soc: sensor.test_ev_battery
```

If Home Assistant says the custom element does not exist, reload the dashboard. If the message persists, enable Advanced Mode in your profile and check **Settings → Dashboards → ⋮ → Resources**. Add `/hacsfiles/ev-garage-card/ev-garage-card.js` as a **JavaScript module** if no EV Garage Card resource is listed, then reload again.

To remove the preview, remove the test card and delete EV Garage Card from HACS. Remove a manually added resource from the dashboard resource list.
