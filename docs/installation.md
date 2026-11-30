# Install the Stage 1 preview

The card shows a read-only garage scene using sample telemetry. It displays 62% state of charge with a 7 kW charging rate. Use a test dashboard while reviewing it.

## HACS custom repository

1. In Home Assistant, open HACS and choose **⋮ → Custom repositories**.
2. Enter `https://github.com/Marc-dApice/ev-garage-card`, select **Dashboard**, and select **Add**.
3. Open **EV Garage Card** in HACS and select **Download**. The preview is distributed from the default branch.
4. On a test dashboard, add a **Manual** card with this YAML.

```yaml
type: custom:ev-garage-card
```

If Home Assistant says the custom element does not exist, reload the dashboard. If the message persists, enable Advanced Mode in your profile and check **Settings → Dashboards → ⋮ → Resources**. Add `/hacsfiles/ev-garage-card/ev-garage-card.js` as a **JavaScript module** if no EV Garage Card resource is listed, then reload again.

To remove the preview, remove the test card and delete EV Garage Card from HACS. Remove a manually added resource from the dashboard resource list.
