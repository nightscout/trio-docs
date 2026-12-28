# CGM
This page shows you how to add your continuous glucose monitor (CGM) to Trio. To check whether yours is supported, see [Compatible CGMs](../../../install/build/requirements/devices/cgm.md#compatible-cgm).

## Step 1: Add CGM

<div class="filmstrip" markdown>

<div markdown>
![Settings screen](img/settings.png){ data-gallery="add-cgm" }

Open Trio's `Settings` tab (the gear), then tap "Devices".
</div>

<div markdown>
![Devices settings](img/devices.png){ data-gallery="add-cgm" }

Tap "Continuous Glucose Monitor".
</div>

<div markdown>
![CGM settings](img/cgm_settings.png){ data-gallery="add-cgm" }

Tap "Add CGM".
</div>

<div markdown>
![Add CGM list](img/add_cgm_list.png){ data-gallery="add-cgm" }

Trio shows the CGMs it supports, grouped by manufacturer. Scroll down to see them all.
</div>

</div>

## Step 2: Select Your CGM
Select your CGM in Trio, then tap its name below for the remaining steps.

| Section in the menu | Name in the menu |
|---|---|
| Abbott | [FreeStyle Libre 1 / 2 / 2+](#freestyle-libre-1-2-2-plus) |
| Abbott | [FreeStyle Libre 3 / 3+](#freestyle-libre-3-3-plus) |
| Dexcom | [Dexcom G6 / ONE](#dexcom-g6-one) |
| Dexcom | [Dexcom G7 / ONE+ / Stelo](#dexcom-g7-one-stelo) |
| Roche | [Accu-Chek SmartGuide](#accu-chek-smartguide) |
| Senseonics | [Eversense (E3, E365)](#eversense-e3-365) |
| Syai | [Syai Ultra](#syai-ultra) |
| Other Sources | [Nightscout as CGM](#nightscout-as-cgm) |
| Other Sources | [xDrip4iOS](#xdrip4ios) |
| Simulator | [Glucose Simulator](#glucose-simulator) |

!!! warning "Dexcom G5 is no longer supported"
    Support for Dexcom G5 was dropped in Trio v1.1.0. Dexcom G5 transmitters (their IDs start with 4) cannot be added. If you used a G5 in an earlier version of Trio, no CGM is selected after you update, and Trio receives no glucose readings until you add a supported CGM.

- - -

### Dexcom G6 / ONE

Trio can get readings from a Dexcom G6 or Dexcom ONE transmitter in two ways. You choose one during setup and can change it later.

| | Direct (Recommended) | Listen to the Dexcom app |
|---|---|---|
| Dexcom app | Must not be connected to this transmitter | Required. It must be installed on the same phone and running the sensor session |
| Start and stop sensor, sensor code, calibration | In Trio | In the Dexcom app |
| Dexcom Share / Follow / Clarity | Nothing is uploaded to Dexcom Share or Clarity | The Dexcom app uploads, as usual |

!!! warning "In Direct mode, the Dexcom app must not be connected"
    If both apps are connected to the transmitter, they interfere with each other and you can lose readings. Without the Dexcom app:

    - The Dexcom app's alerts will not reach you. Review Trio's own [Glucose Alarm Limits](../notifications/trio-notifications.md#glucose-alarm-limits) first. Trio's alerts about the sensor itself, such as signal loss, make no sound.
    - Dexcom Follow and Clarity stop getting readings. Followers can use [Nightscout](../services/nightscout.md) instead.

<div class="filmstrip" markdown>

<div markdown>
![Dexcom G6 Transmitter ID](img/1_dexcom_g6_transmitter_id.png){ data-gallery="dexcom-g6" }

**Step 3**
Type the 6-character transmitter ID, or tap "Scan package code" to scan the code on the transmitter box with your camera. The ID is on the transmitter box next to the barcode, and on the back of the transmitter.
</div>

<div markdown>
![Dexcom G6 Direct](img/2_dexcom_g6_direct.png){ data-gallery="dexcom-g6" }

**Step 4**
Choose "Direct" or "Listen to the Dexcom app".
</div>

<div markdown>
![Dexcom G6 Sensor Code](img/3_dexcom_g6_sensor_code.png){ data-gallery="dexcom-g6" }

**Step 5 (Direct only)**
Type the 4-digit code from the adhesive label of the sensor applicator, or tap "Scan applicator code". Use the code of the applicator you insert. A code from a different applicator makes readings inaccurate.
</div>

</div>

If your sensor has no code, tap "Start Without a Code" in Step 5. The transmitter then asks for two fingerstick glucose values after warmup, and for one more value each day.

**Step 6**
Keep your phone near the transmitter while Trio connects. This can take a few minutes. In Direct mode, iOS shows a Bluetooth pairing request the first time. Tap "Pair" within about a minute.

**Step 7**
If the sensor is new, wait for warmup to end. Warmup takes 2 hours for Dexcom G6 and Dexcom ONE, and 50 minutes for an [Anubis](#anubis-transmitters) transmitter. You get no glucose readings, alerts, or alarms until then.

!!! warning "Do not dose from early readings"
    Do not make insulin decisions from the first readings after warmup, or from readings that do not match how you feel. Use a fingerstick meter instead, and follow the instructions of your care team.

**Step 8**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

#### Changing sensors and transmitters

Open `Settings` > `Devices` > `Continuous Glucose Monitor` and tap "Dexcom G6 / ONE".

- **New sensor (Direct mode):** tap "Stop Sensor Session" if the old session is still running, then tap "Pair New Sensor" and enter the new sensor code. A stopped session cannot be restarted.
- **New sensor (listening to the Dexcom app):** start and stop the sensor in the Dexcom app. Trio will automatically pick it up.
- **New transmitter:** tap "Transmitter Details", then "Pair New Transmitter". You do not need to delete the CGM first. In Direct mode, this ends the current sensor session.
- **Switch between the two modes:** tap "Transmitter Details" and use the "Passive Mode" switch. Before you switch to Direct mode, close the Dexcom app and turn off its Bluetooth access, or delete the app.

#### Anubis Transmitters

An Anubis is a Dexcom G6 transmitter that has been modified by a third party, not by Dexcom. Trio recognizes it automatically in Direct mode. With an Anubis, Trio:

- uses a 50-minute warmup instead of 2 hours
- lets you choose how long a sensor session lasts, from 10 to 60 days
- offers a third choice, "Anubis Extra", in the "Bluetooth Channel" setting under "Transmitter Details". This channel is still in test. If readings stop, change back to "Phone App".

!!! warning "Modified transmitters and extended sensor wear"
    Dexcom does not support modified transmitters or wearing a G6 sensor longer than 10 days. Sensor readings can drift the longer you wear a sensor. If a reading does not match how you feel, check it with a fingerstick meter before you make any treatment decision. Talk with your care team before you extend sensor wear. This page is not medical advice.

##### Changing the Sensor Lifetime

This is only available for an Anubis in Direct mode.

1. Open `Settings` > `Devices` > `Continuous Glucose Monitor` and tap "Dexcom G6 / ONE".
1. Tap "Session Length". The default is 10 days.
1. Turn the wheel to a value from 10 to 60 days, then tap "Save". This also applies to the sensor you are wearing now.

![Session Length](img/dexcom_g6_session_length.png){ width="300px" }
{align=center}

!!! info "Session Length does not stop the session"
    Session Length only sets when Trio shows the sensor as expired and sends the expiry alerts. If the transmitter keeps sending readings after that, Trio keeps using them. To end the session, tap "Stop Sensor Session".

##### Transmitter Battery

Check the battery from time to time with the "Battery" row on the "Dexcom G6 / ONE" settings screen. Tap it to see Voltage B, which is the number to watch. The battery in an Anubis can be replaced, so you do not need a new transmitter, even though Trio's messages say to order one.

| Voltage B | What Trio shows | What to do |
|---|---|---|
| Above 2750 mV | Normal | Nothing |
| 2750 mV or lower | Low | Plan a battery replacement. The battery may not last until the end of a long Anubis session. |
| 2700 mV or lower | Replace Now | Replace the battery as soon as possible. Readings can be missing or late, and the transmitter may stop at any time. If readings stop, use a fingerstick meter. |

#### Calibration (Direct mode)

With a sensor code, the G6 is factory calibrated and does not need calibrations. In Direct mode, the settings screen has a "Calibrate" row that becomes available after warmup. Before you calibrate, Trio shows its guidance. Read it first.

![Before You Calibrate](img/dexcom_g6_before_calibrate.png){ width="32%" }
![How to Calibrate](img/dexcom_g6_how_to_calibrate.png){ width="32%" }
![After You Calibrate](img/dexcom_g6_after_calibrate.png){ width="32%" }
{align=center}

When Trio listens to the Dexcom app, calibrate in the Dexcom app.

- - -

### Dexcom G7 / ONE+ / Stelo

Trio can connect to the sensor directly, so the Dexcom app is not needed, or it can read glucose from the Dexcom app on the same phone. You choose one during setup and can switch later.

| | Pair Sensor (direct) | Use with the Dexcom App Instead |
|---|---|---|
| Dexcom app on the phone | Must be removed, and must stay off | Must stay installed and keep running the sensor |
| What you need | The 4-digit pairing code printed on the sensor applicator | A sensor already running in the Dexcom app |
| Who alerts you | Trio | The Dexcom app |
| Dexcom Share / Follow / Clarity | Trio can upload to Dexcom Share (optional sign-in), but nothing reaches Clarity | The Dexcom app uploads, as usual |

!!! warning "In direct mode, alerts come from Trio"
    A sensor works with only one app at a time. While it is paired directly to Trio, do not let the Dexcom G7, ONE+, or Stelo app use it.

    The Dexcom app's alerts will not reach you, and your Dexcom alert settings are not carried over. Before you rely on Trio's alerts, review your [Glucose Alarm Limits](../notifications/trio-notifications.md#glucose-alarm-limits) and check that iOS lets Trio's notifications through.

!!! warning "Stelo is labeled for people who do not use insulin"
    Dexcom sells Stelo over the counter and labels it for adults who do not use insulin. Talk with your care team before using Stelo readings for automated insulin delivery.

The Stelo app shows a narrower glucose range, updates less often, and does not have real-time high and low alarms or Dexcom Follow. These limits come from the app, not the sensor. With Trio, you get readings from 40 to 400 mg/dL (2.2 to 22.2 mmol/L) every 5 minutes, Trio's own alarms, and sharing through [Nightscout](../services/nightscout.md).

**Before you pair directly**

- If the Dexcom G7, ONE+, or Stelo app is on the phone, delete it, or offload it in iOS `Settings` > `General` > `iPhone Storage`.
- If the Dexcom app has already used the sensor you are pairing, wait about 15 minutes after it last connected.

**If you use the Dexcom app,** you only need Step 3 and Step 8. When you start a new sensor in the Dexcom app, Trio will automatically pick it up.

<div class="filmstrip" markdown>

<div markdown>
![Dexcom G7 start screen](img/1_dexcom_g7_start.png){ data-gallery="dexcom-g7" }

**Step 3**
Tap "Pair Sensor" to connect to the sensor directly, or "Use with the Dexcom App Instead".
</div>

<div markdown>
![Dexcom G7 Apply the Sensor](img/2_dexcom_g7_apply_sensor.png){ data-gallery="dexcom-g7" }

**Step 4 (Direct only)**
If the sensor is new, apply it and keep the applicator, because the pairing code is printed on it. Then tap "Sensor Is On, Continue".
</div>

<div markdown>
![Dexcom G7 Scan the Applicator](img/3_dexcom_g7_scan_code.png){ data-gallery="dexcom-g7" }

**Step 5 (Direct only)**
Tap "Scan Applicator", or tap "Enter Code by Hand" and type the 4-digit code.
</div>

<div markdown>
![Dexcom G7 Sensor Paired](img/4_dexcom_g7_paired.png){ data-gallery="dexcom-g7" }

**Step 6 (Direct only)**
Wait for "Sensor Paired". If iOS asks to pair with the sensor, tap "Pair". Readings arrive every 5 minutes once the sensor's warmup ends.
</div>

<div markdown>
![Dexcom G7 Dexcom Share](img/5_dexcom_g7_share.png){ data-gallery="dexcom-g7" }

**Step 7 (Direct only, optional)**
Sign in to Dexcom Share if you want your followers to keep seeing your glucose in the Dexcom Follow app, or tap "Not Now".
</div>

</div>

**Step 8**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

#### Changing sensors and modes

Open `Settings` > `Devices` > `Continuous Glucose Monitor` and tap your CGM.

- **New sensor (Direct mode):** tap "Pair New Sensor". Trio switches to the new sensor right away, even if it is still warming up.
- **Switch to the Dexcom app:** tap "Use with the Dexcom App Instead", then add the sensor in the Dexcom app with its 4-digit pairing code. The sensor may take up to 15 minutes to accept the Dexcom app. Alerts then come from the Dexcom app.
- **Switch to direct mode:** tap "Pair Sensor Directly".

#### Calibration (Direct mode)

G7, ONE+, and Stelo sensors are factory calibrated and do not need calibrating. If you do calibrate in Trio, read the on-screen guidance first. A large difference from your meter is a reason for caution, not for calibrating. If it does not go away, replace the sensor.

- - -

### FreeStyle Libre 1 / 2 / 2 Plus
Use this option to connect a Libre 2 or Libre 2 Plus sensor directly to Trio, or a Libre 1 sensor through a third-party transmitter. Some European Libre 2 and Libre 2 Plus sensors also work through a transmitter. For Libre 3 and Libre 3 Plus sensors, see [FreeStyle Libre 3 / 3 Plus](#freestyle-libre-3-3-plus) instead.

Trio cannot start these sensors. Start a Libre 1 sensor with the Libre app or reader, and wait for its warmup to end before you continue.

For every new Libre 2 or Libre 2 Plus sensor you connect directly:

1. Start the sensor with the Libre app.
1. Before the warmup ends, find the Libre app in the iPhone's `Settings` and turn off its Bluetooth access.
1. Wait for the warmup to end. It takes about 60 minutes.
1. Continue with the steps below.

!!! warning "The Libre app's alarms will not reach you"
    Keep Bluetooth off for the Libre app for as long as Trio reads the sensor directly. The sensor connects to only one app at a time, so Trio can lose its readings if the Libre app connects. If it connects after the warmup, you may not be able to use that sensor with Trio at all. Set up Trio's own [Glucose Alarm Limits](../notifications/trio-notifications.md#glucose-alarm-limits) before you rely on this CGM.

<div class="filmstrip" markdown>

<div markdown>
![Libre Setup](img/1_libre_setup.png){ data-gallery="libre" }

**Step 3**
Tap "Libre 2 Direct" to use Libre 2 or Libre 2 Plus sensors, or "Bluetooth Transmitters" to use a sensor with a Miao Miao or other third-party transmitter.
</div>

<div markdown>
![Libre 2 Setup](img/2_libre2_pairing.png){ data-gallery="libre" }

**Step 4 (Libre 2 Direct)**
Tap "Pair Sensor", then hold the top of your phone against the sensor until a check mark appears. Keep the phone unlocked and Trio open. It can take up to four minutes for the connection to start working.
</div>

<div markdown>
![Libre 1 Setup](img/2_libre1_bluetooth_transmitter.png){ data-gallery="libre" }

**Step 4 (Bluetooth Transmitters)**
Select your third-party transmitter from the list of found devices and tap "Save".
</div>

</div>

The first time you pair a Libre 2 or Libre 2 Plus sensor from outside Europe, your phone needs an internet connection. If Trio says the keys for the sensor are not available, connect to the internet and scan again.

If pairing a Libre 2 or Libre 2 Plus sensor fails several times in a row, stop and wait at least 5 minutes before you try again. Too many attempts in a short time can make the sensor stop responding for a while.

**Step 5**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

### FreeStyle Libre 3 / 3 Plus

!!! warning "Only one app can read the sensor"
    Pair a new sensor that you have not started in another app. A sensor you already started in the FreeStyle Libre 3 app cannot be paired to Trio.

    A sensor you start in Trio can no longer be read by the FreeStyle Libre 3 app, so that app's alarms will not reach you. Set up Trio's own [Glucose Alarm Limits](../notifications/trio-notifications.md#glucose-alarm-limits) before you rely on this CGM, and consider a remote monitoring option such as Nightscout so someone else can see a low or high that you miss.

!!! warning "Wait until warm-up is completed"
    A newly started sensor warms up for about 60 minutes and reports no glucose during that time. Trio shows the remaining warm-up time on the home screen.
    Before using automated insulin delivery, be sure the warm-up has completed and the readings look reasonable to you.

!!! important "A paid Apple Developer account is required"
    Pairing uses Near Field Communication (NFC), the short-range technology that lets you hold your phone against the sensor to talk to it. NFC is not available when Trio is built with a free Apple Developer account. See [Apple Developer Account](../../../install/build/requirements/apple-developer.md).

<div class="filmstrip" markdown>

<div markdown>
![Libre 3 Apply a new Sensor](img/1_libre3_apply_sensor.png){ data-gallery="libre-3" }

**Step 3**
Apply a new sensor to the back of your upper arm. Tap "HOW TO APPLY A SENSOR" if you would like Trio to walk you through it, then tap "Next".
</div>

<div markdown>
![Libre 3 Scan new Sensor](img/2_libre3_scan_sensor.png){ data-gallery="libre-3" }

**Step 4**
Tap "Start pairing", then hold the top of your phone against the sensor and keep it still. Your phone vibrates once the sensor is paired. If the phone moves away too early, the scan fails and you can try again.
</div>

</div>

**Step 5**
Wait for Trio to finish pairing. Trio then receives a glucose reading every 5 minutes once warm-up is finished.

**Step 6**
Write down your Receiver ID, which you will find in the Debug Info section of the Libre 3 CGM settings page. You need it to re-pair a sensor that is already running, for example after you delete the CGM from Trio or reinstall the app. To use it, tap "Recover existing sensor" on the pairing screen and enter the ID.

**Step 7**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -


### Eversense E3 / 365

!!! warning "Wait until the initialization phase is completed"
    During the initialization phase of this system, the glucose reading might be incorrect.
    Before using automated insulin delivery, be sure to complete the initialization phase using the original Eversense app.
    Since swelling at the insertion site can cause inaccurate readings, make sure that you are getting stable readings
    before switching to Trio.  This could be as long as the start of weekly calibrations (Day 14).

!!! warning "Do not use the Eversense 365 app and Trio concurrently"
    The 365 transmitter is not able to connect to multiple apps or devices at the same time, due to the security protocol.
    Make sure you either use the Eversense app or Trio, but not both at the same time.

Before you add the CGM to Trio, disconnect the transmitter from the Eversense app:

1. In the Eversense app, open "Connect" from the main menu and tap the connected sensor.
1. Tap "OK" to disconnect the transmitter.
1. In the iPhone's Bluetooth settings, forget the transmitter.

<div class="filmstrip" markdown>

<div markdown>
![Eversense Transmitter type selection](img/1_eversense_transmitter_selection.PNG){ data-gallery="eversense" }

**Step 3**
Select whether you want to pair the Eversense E3 or the Eversense 365.
</div>

<div markdown>
![Eversense Account login](img/2_eversense_account_login.PNG){ data-gallery="eversense" }

**Step 4 (only for Eversense 365)**
Log in using your Eversense account. If you do not have an account or you forgot your password, use the links on this screen.
</div>

<div markdown>
![Eversense Transmitter scanning](img/3_eversense_transmitter_scanning.PNG){ data-gallery="eversense" }

**Step 5**
Put your Eversense transmitter in pairing mode by pressing its button 3 times, and wait until your serial number shows up on screen. Tap the transmitter, accept the pairing prompt if iOS shows one, and wait until pairing is complete.
</div>

</div>

**Step 6**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

#### Calibrating, charging, and sharing

Open `Settings` > `Devices` > `Continuous Glucose Monitor` and tap your CGM.

- **Calibrating:** "Next calibration in" shows when the next calibration is due. After its first two weeks, the Eversense 365 needs one every week. Take a fingerstick when your glucose is steady, then tap "Calibrate transmitter" and enter the value.
- **Charging:** check the battery level on the same screen and charge the transmitter often, for example at the same time each day.
- **Sharing:** tap "DMS Settings" to upload your readings to Eversense and invite followers to the Eversense NOW app. Some readings may not be uploaded, so do not rely on this as the only way for someone to follow you.

!!! warning "Readings stop if a calibration is late"
    If you miss a calibration by more than a day, the transmitter stops sending glucose readings, and Trio cannot adjust insulin delivery without them. If you wait too long, you have to do 4 fingerstick calibrations to start again.

- - -

### Accu-Chek SmartGuide

<div class="filmstrip" markdown>

<div markdown>
![Accu-Chek Scanning](img/1_accu-chek-scanning.png){ data-gallery="accu-chek" }

**Step 3**
Wait a minute while Trio is scanning for your Accu-Chek SmartGuide.
</div>

<div markdown>
![Accu-Chek Device Found](img/2_accu-chek_device_found.png){ data-gallery="accu-chek" }

**Step 4**
Once Trio has found your Accu-Chek SmartGuide, confirm the serial number. It is on the twist cap of your applicator.
</div>

<div markdown>
![Accu-Chek Pairing](img/3_accu-chek_pairing.png){ data-gallery="accu-chek" }

**Step 5**
Trio then pairs with your CGM and sets it up. If iOS asks for a Bluetooth pairing code, use the code at the top of the twist cap.
</div>

</div>

Keep the twist cap or write the code down. You need it to pair the sensor again if you remove it from the iPhone's Bluetooth list or move to a new phone.

**Step 6**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

### Syai Ultra

!!! warning "Do not use the Syai app and Trio at the same time"
    The sensor talks to only one app at a time. Force-quit the official Syai app before you pair, and stay signed out of it while Trio is using the sensor.

You need a Syai account and internet access.

<div class="filmstrip" markdown>

<div markdown>
![Syai Ultra welcome screen](img/1_syai_welcome.png){ data-gallery="syai" }

**Step 3**
If you are starting a new sensor, apply it. Tap "Placement Guide" if you need help, then tap "Continue".
</div>

<div markdown>
![Syai Ultra sign in](img/2_syai_sign_in.png){ data-gallery="syai" }

**Step 4**
Sign in to your Syai account.
</div>

<div markdown>
![Syai Ultra data sharing choice](img/3_syai_data_sharing.png){ data-gallery="syai" }

**Step 5**
Choose what Trio shares with Syai. "Full" is already selected and uploads your glucose readings to Syai. You can change this later.
</div>

<div markdown>
![Syai Ultra sensor on your account](img/4_syai_existing_sensor.png){ data-gallery="syai" }

**Step 6 (sensor already running)**
If a sensor is already running on your account, Trio shows it. Tap "Use This Sensor" to keep using it in Trio.
</div>

<div markdown>
![Syai Ultra pair a new sensor](img/5_syai_pair_new_sensor.png){ data-gallery="syai" }

**Step 7 (new sensor)**
Tap "Scan Applicator" to scan the QR code on the sensor applicator, or "Search Nearby", and follow the prompts to pair it.
</div>

</div>

**Step 8**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

### Glucose Simulator

!!! warning
    If using a Glucose Simulator, it is important to understand:
     
    - You will only experience the user interface of Trio.
    - Using a Glucose Simulator does not indicate how the app will perform, nor will it give accurate guidance or suggestions for insulin dosing.
    - A Glucose Simulator should **NEVER** be used with a live pump connected to a living person or pet.
    - **Only use a Glucose Simulator if you understand the conditions above.**

**Step 3**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

### Nightscout as CGM
While using Nightscout as a CGM is an option, it should be avoided if possible because it does not keep Trio running in the background like other CGM options. It also depends on an internet connection.

**Step 3**
If Nightscout is not connected yet, tap "Configure Nightscout" and enter your [Nightscout](../services/nightscout.md) details.

**Step 4**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

### xDrip4iOS
To use xDrip4iOS as a CGM source, you must build it yourself with the same Apple Developer account you used to build your Trio app. You cannot use Shuggah or a version distributed by someone else's TestFlight. See [xDrip4iOS](../../../usage/ecosystem/xdrip4ios.md) for how to set it up.

However, if you are using Dexcom G6 or ONE with xDrip4iOS, you can choose the "Dexcom G6 / ONE" option in Trio instead and pick "Listen to the Dexcom app" during setup. This works even if you're using Shuggah or someone else's TestFlight of xDrip4iOS.

**Step 3**
Check that "Heartbeat" shows "Enabled" on Trio's xDrip4iOS screen.

!!! warning "Without a heartbeat, looping can stop"
    If "Heartbeat" shows "Not used", Trio may stop looping while the phone is locked or Trio is in the background. This happens when xDrip4iOS is not connected directly to a Bluetooth CGM, for example when it follows Nightscout or Dexcom Share. See [Heartbeat: What Keeps Trio Looping](../../../usage/ecosystem/xdrip4ios.md#heartbeat-what-keeps-trio-looping).

**Step 4**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

## After Your CGM Is Set Up

To see your CGM's status, change sensors, or delete the CGM, tap its name in `Settings` > `Devices` > `Continuous Glucose Monitor`. To switch to a different kind of CGM, delete the current one first.

!!! warning "No readings means no automated adjustments"
    Trio cannot adjust insulin delivery to your glucose without current CGM readings. When your CGM shows a problem, use a blood glucose meter for treatment decisions and follow the plan you have agreed with your care team.

### Read on Apple Watch (Dexcom only)

If a paired Apple Watch has the Trio watch app installed, the CGM settings screen for Dexcom sensors has a "Read on Apple Watch" switch. When it is on, the watch reads the sensor itself, so it keeps showing glucose and can raise its own glucose alarms when your phone is out of range.

!!! warning "Trio does not dose from readings the watch takes itself"
    The watch does **not** send these readings to Trio on the iPhone.

- **Dexcom G6 / ONE:** a Dexcom receiver, or a pump that gets glucose from the same transmitter, can lose its connection and get no readings. Read the on-screen warning before you tap "Turn On".
- **Dexcom G7 / ONE+ / Stelo:** the Dexcom watch app cannot read the sensor at the same time. If Trio reads through the Dexcom app, you also need the sensor's 4-digit pairing code.
- **Followers:** turn on "Upload Watch Readings to Nightscout" in `Settings` > `Devices` > `Smart Watch` > `Apple Watch` so they still see readings while your iPhone is not getting them. The watch needs internet access for this.

### Libre Calibrations

With a FreeStyle Libre CGM, you can add meter values under "Libre Calibrations" on the CGM settings screen.

!!! warning "Calibrations affect insulin dosing"
    These calibrations change the glucose values Trio uses for dosing. A wrong meter value makes every later reading wrong. Talk with your care team before using this, and remove the calibrations if readings no longer match your meter.

- - -

## Smooth Glucose Value
**Default:** _OFF_  

Smooths your CGM readings with Adaptive Smoothing, a method from AndroidAPS (AAPS) that follows real rises and falls while ignoring one-off spikes.

Trio uses the smoothed values for its dosing decisions, so it does not over-react to small or short-term changes. The glucose values you see and your alerts still use your actual (raw) CGM readings.

In the charts, the dots are your actual CGM readings and the light gray line is the smoothed values:

![Glucose chart with a light gray smoothed line running through scattered CGM readings](img/smooth_glucose_chart.png){ width="500px" }
{align=center}

- - -
