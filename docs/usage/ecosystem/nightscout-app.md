# Nightscout

*Nightscout* is an open-source web app that stores and displays personal diabetes data. You can use a hosting service for your *Nightscout* site or host it yourself. *Trio* can upload its data to your *Nightscout* site so that you, your caregivers, and apps such as *LoopFollow* can see it from anywhere. *Trio* can also download a few kinds of entries from *Nightscout*.

!!! info "Learn more about Nightscout"
    - [Nightscout documentation](https://nightscout.github.io/)

To connect *Trio* to *Nightscout*, see [Nightscout settings](../../configuration/settings/services/nightscout.md).

## Prerequisites

1. **A *Nightscout* site**
    - Use the latest *Nightscout* version (15.0.2 or later). Older versions do not display *Trio*'s data correctly, including the OpenAPS pill.
    - Your site's URL must start with `https://`.
    - To set up a site, see [Nightscout as a service](https://nightscout.github.io/#nightscout-as-a-service) or [hosting it yourself](https://nightscout.github.io/nightscout/platform/).
2. **Your *Nightscout* API secret**, which you chose when you set up the site.
3. **An internet connection on the *Trio* phone.**

To find your *Nightscout* version:

![Find Nightscout Version](img/find-ns-version.png){width="600"}
{align="center"}

## What Trio **Uploads** to Nightscout

When `Allow Uploading to Nightscout` is on, *Trio* uploads the following:

### Glucose

When `Upload Glucose` is also on, *Trio* uploads the CGM readings it receives. If another app already uploads your CGM readings to the same *Nightscout* site, turn `Upload Glucose` off to avoid duplicate readings. Either way, these pills need glucose readings in *Nightscout*:

<div class="grid cards" markdown>

-   __Current Glucose Reading__

    - - -
    
    ![Current Glucose](img/current-glucose-trend.png){width="300"}

-   __Change in Glucose__

    - - -
    
    ![Glucose Delta](img/glucose-delta.png){width="300"}

-   __Time Since Last Glucose Reading__

    - - -
    
    ![Time Since Last Glucose NS](img/time-since-last-glucose-ns.png){width="300"}

</div>

With `Upload CGM Sensor States` on, *Trio* also uploads sensor errors and warmups as notes for Dexcom sensors.

*Trio* uploads sensor start events, which *Nightscout* uses for the sensor age (SAGE) pill. Note that *Trio* does not upload sensor start events when using *xDrip4iOS* or *Nightscout* as your CGM source.

<div class="grid cards" markdown>

-   __Sensor Age (SAGE)__

    - - -
    
    ![Sensor Age](img/sensor-age.png){width="300"}

</div>

### Loop Status

After each loop cycle, *Trio* uploads its status: insulin on board (IOB), carbs on board (COB), forecasts, the reason for its latest decision, pump status and phone battery. In *Nightscout*, this shows up in pills such as these:

<div class="grid cards" markdown>

-   __OpenAPS Pill__

    - - -
    
    ![OpenAPS Pill NS](img/openaps-pill-ns.png){width="300"}

-   __Insulin on Board (IOB)__

    - - -
    
    ![IOB Pill NS](img/current-iob-ns.png){width="300"}

-   __Carbs on Board (COB)__

    - - -
    
    ![COB Pill NS](img/current-cob-ns.png){width="300"}

-   __Pump Reservoir Status__

    - - -
    
    ![Pump Status](img/pump-status.png){width="300"}

-   __Pump Battery Status__

    - - -
    
    ![Pump Battery Status](img/pump-battery-status.png){width="300"}

-   __Phone Battery Level__

    - - -
    
    ![Phone Battery Status](img/phone-battery-status.png){width="300"}

</div>

Hover over the OpenAPS pill in *Nightscout* to see the details of *Trio*'s latest loop cycle:

![Expanded OpenAPS Pill](img/expanded-openaps-pill.png){width="600"}
{align="center"}

!!! warning "IOB and COB in Nightscout can come from Nightscout instead of Trio"
    The IOB and COB pills show *Trio*'s values only while *Trio*'s latest loop status is recent: within 30 minutes for IOB, and within 10 minutes for COB. After that, *Nightscout* calculates IOB and COB itself from the treatments it has, and its numbers can differ a lot from *Trio*'s.

    To check which you are seeing, hover over the pill: **Source** shows **OpenAPS** for *Trio*'s values and **Careportal** for *Nightscout*'s own calculation. If *Trio* has not uploaded recently, check *Trio* itself before acting on these numbers.

### Insulin and Pump Events

- **Boluses**: manual boluses, automatic boluses (SMBs) and external insulin
- **Temp basals**: the temporary basal rates *Trio* sets. Your scheduled basal rates are part of the profile (see below), not uploaded as separate treatments. *Nightscout* combines the two to show your basal rate.
- **Suspend and resume**, uploaded as notes
- **Pump alarms**, uploaded as announcements
- **Site changes and reservoir changes**, which *Nightscout* uses for the cannula age (CAGE) pill

<div class="grid cards" markdown>

-   __Current Basal Rate__

    - - -
    
    ![Current Basal Rate](img/current-basal-rate.png){width="300"}

-   __Basal Rate Details__

    - - -
    
    ![Basal Rate Details](img/basal-rate-details.png){width="300"}

-   __Cannula Age (CAGE)__

    - - -
    
    ![Cannula Age](img/cannula-age.png){width="300"}

</div>

### Meals

Carbs, fat and protein you enter in *Trio*, including the future carb entries *Trio* creates for fat and protein.

### Temporary Targets

- Target, start time and duration
- The temp target's name, shown under Notes

The sensitivity change a temp target causes is not shown on the temp target. You can find it by hovering over the OpenAPS pill and looking at Autosens.

### Overrides

- Override name, start time and duration. *Nightscout* shows overrides as "Exercise" events.
- *Nightscout* does not show what the override changes, so give your overrides useful names.
- An override with no end time shows in *Nightscout* with a duration of 30 days.
- If you edit an override while it is running, *Trio* deletes the old entry in *Nightscout* and uploads a new one.

### Therapy Profile

*Trio* uploads your profile when you turn on `Allow Uploading to Nightscout` and whenever your settings change. It includes your basal rates, carb ratios, insulin sensitivities (ISF), glucose targets and duration of insulin action (DIA).

The profile also carries the details *LoopFollow* needs to send *Trio* Remote Control commands to this phone.

### When Trio Uploads

*Trio* uploads new data shortly after it changes, such as after a loop cycle, a new glucose reading or a new treatment. Data is sent in batches of up to 100 entries.

!!! warning "Gaps longer than 24 hours are not filled"
    *Trio* only uploads entries from the last 24 hours. If *Trio* cannot reach *Nightscout* for longer than that, for example with no internet connection, older entries are not uploaded later, and *Nightscout* will have a gap.

## What Trio **Downloads** from Nightscout

### Carbs and Temporary Targets

When `Allow Fetching from Nightscout` is on, *Trio* downloads carb entries and temporary targets that were entered in *Nightscout*, for example through Careportal. See [Remote Commands Through Nightscout](#remote-commands-through-nightscout) for the safety caveats.

*Trio* skips entries that *Trio* itself, AndroidAPS, iAPS or *Loop* uploaded, so they are not counted twice.

!!! note "Deleting carb entries"
    - Delete carb entries in *Nightscout* first, then in *Trio*.
    - If you delete an entry in *Trio* but not in *Nightscout*, *Trio* downloads it again.
    - If you delete an entry in *Nightscout*, it is not deleted from *Trio* automatically.

### Glucose { #glucose-download }

*Trio* downloads glucose from *Nightscout* when you select *Nightscout* as your CGM, or when you tap `Backfill Glucose`. These do not depend on `Allow Fetching from Nightscout`.

*Nightscout* as a CGM does not provide a heartbeat, so *Trio* will not loop reliably in the background with it.

### Therapy Profile (Onboarding Only) { #therapy-profile-download }

During onboarding, *Trio* can import your basal rates, carb ratios, ISF and targets from a *Nightscout* profile. Check every imported value before you use it.

## Remote Commands Through Nightscout

There are two ways for a caregiver to send commands to *Trio*:

- **[*LoopFollow*](loopfollow.md) with *Trio* Remote Control (recommended).** Supports meals, boluses, temp targets and overrides. Commands go to the *Trio* phone as encrypted push notifications rather than as *Nightscout* treatments. *LoopFollow* still needs the profile *Trio* uploads to *Nightscout* to reach the phone. See [Remote Control](../../configuration/settings/features/remote-control.md).
- ***Nightscout* Careportal.** Only carb entries and temporary targets (set and cancel). This needs a *Nightscout* token with the `careportal` role, and `Allow Fetching from Nightscout` must be on in *Trio*. (*LoopFollow* no longer sends commands through *Nightscout*.)

!!! warning "Careportal safety caveats"
    - **There can be a delay.** *Trio* only sees a Careportal entry the next time it downloads from *Nightscout*.
    - **Carbs are not checked against *Trio*'s Max Carbs setting.** A typo, such as 150 instead of 15, will be accepted.
    - **Insulin entered in Careportal is ignored.** *Trio* does not download insulin entries, so an injection logged only in *Nightscout* is not counted in IOB. Log injections in *Trio* instead.
    - **Enter the same value for `Top` and `Bottom` when setting a temp target.**

## Security

- *Trio* stores your API secret in the iPhone Keychain.
- *Trio* sends a SHA-1 hash of the API secret with each request. *Nightscout* accepts that hash in place of the secret, so it gives the same access as the secret itself. What protects it in transit is the HTTPS connection, which is why your URL must start with `https://`.
- Anyone with your API secret can read and change your *Nightscout* data. For apps and people that only need to view data, such as *LoopFollow*, use a [*Nightscout* token](https://nightscout.github.io/nightscout/admin_tools/#subjects-and-roles) with read access instead.
- When you connect, *Trio* uploads a short note to *Nightscout* to confirm the connection works.

## Troubleshooting

### Connection Failed

1. Check that the URL is correct and starts with `https://`.
2. Check that the API secret matches the one in your *Nightscout* site's settings.
3. Check that the iPhone has an internet connection.
4. Open your *Nightscout* URL in an internet browser such as Safari to confirm the site is up.

### Data Not Appearing in Nightscout

1. Check that `Allow Uploading to Nightscout` is on. For glucose, also check `Upload Glucose`.
2. Check that the iPhone has an internet connection.
3. Check that your *Nightscout* version is 15.0.2 or newer.
4. Check that the API secret is correct.

### OpenAPS Pill Not Showing

The OpenAPS pill needs *Nightscout* 15.0.2 or newer and the `openaps` plugin turned on. In your *Nightscout* settings (config vars):

| Config Var | Should include |
|:--|:--|
| `ENABLE` | `openaps` |
| `SHOW_PLUGINS` | `openaps` |
| `SHOW_FORECAST` | `openaps` |

`ENABLE` and `SHOW_PLUGINS` are lists of plugin names separated by spaces. Add `openaps` to the list; do not replace the other names, or those features will stop showing.

!!! note
    Restart your *Nightscout* site after changing these settings.

### Coming From Loop?

If you used the *Loop* app before *Trio*:

1. In the config vars shown in [OpenAPS Pill Not Showing](#openaps-pill-not-showing), replace `loop` with `openaps`.
2. Stop the *Loop* app from uploading to *Nightscout*: remove *Nightscout* from *Loop*'s Services, then add your *Nightscout* URL and API secret to *Trio*.
3. You may also need to [update the profile](#update-profile) so that *Trio*'s profile replaces the one *Loop* uploaded.

### Duplicate Carb Entries

Duplicates usually come from more than one app uploading to the same *Nightscout* site.

- *Trio* only filters out other systems' entries when **downloading**. It cannot stop other apps from uploading the same meal.
- Look at the `enteredBy` field in *Nightscout* to see which app uploaded each entry.

### Update Profile

1. If the Debug Info in *LoopFollow* is missing a Device Token or a Bundle ID, as shown on the left side of the graphic below, make sure the [*Loop* app is no longer uploading to *Nightscout*](#coming-from-loop).
2. To force *Trio* to upload its profile again, turn `Allow Uploading to Nightscout` off in *Trio*, then turn it back on.
3. In *LoopFollow*, pull down on the glucose value to refresh, or restart the app.

![LoopFollow update profile](img/lf-update-profile.png){width="600"}
{align=center}
