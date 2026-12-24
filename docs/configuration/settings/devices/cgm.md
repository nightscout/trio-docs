# CGM
This section allows you to choose your glucose data source. Most options are self-explanatory.  For more information on compatible CGMs, please see the following [link](../../../install/build/requirements/devices/cgm.md#compatible-cgm).

## Step 1: Add CGM

The first step in setting up your continuous glucose monitor (CGM) on Trio is to go to **Settings > Devices > Continuous Glucose Monitor** and tap **Add CGM**. Trio shows the CGMs it supports, grouped by manufacturer.

![CGM Setup](img/cgm_setup.png)
{align=center}

## Step 2: Select Your CGM
Select your CGM from the in-app menu and from the options below for step by step instructions. The links below will guide you through the connection instructions for your specific CGM:  

The in-app menu groups the choices by manufacturer, in this order:

| Section in the menu | Name in the menu | Instructions |
|---|---|---|
| Abbott | FreeStyle Libre 1 / 2 / 2+ | [FreeStyle Libre 1 / 2 / 2 Plus](#freestyle-libre-1-2-2-plus) |
| Abbott | FreeStyle Libre 3 / 3+ | [FreeStyle Libre 3 / 3 Plus](#freestyle-libre-3-3-plus) |
| Dexcom | Dexcom G6 / ONE | [Dexcom G6 / ONE](#dexcom-g6-one) |
| Dexcom | Dexcom G7 / ONE+ / Stelo | [Dexcom G7 / ONE+](#dexcom-g7-one) |
| Roche | Accu-Chek SmartGuide | [Accu-Chek SmartGuide](#accu-chek-smartguide) |
| Senseonics | Eversense (E3, E365) | [Eversense E3 / 365](#eversense-e3-365) |
| Syai | Syai Ultra | [Syai Ultra](../../../install/build/requirements/devices/cgm.md#syai-ultra) |
| Other Sources | Nightscout as CGM | [Nightscout as CGM](#nightscout-as-cgm) |
| Other Sources | xDrip4iOS | [xDrip4iOS](#xdrip4ios) |
| Simulator | Glucose Simulator | [Glucose Simulator](#glucose-simulator) |

!!! warning "Dexcom G5 is no longer supported"
    Support for Dexcom G5 was dropped in Trio v1.1.0. Dexcom G5 transmitters (their IDs start with 4) cannot be added. If you used a G5 in an earlier version of Trio, no CGM is selected after you update, and Trio receives no glucose readings until you add a supported CGM.

- - -

### Dexcom G6 / ONE

Trio can get readings from a Dexcom G6 or Dexcom ONE transmitter in two ways. You choose one during setup and can change it later.

| | Direct (Recommended) | Listen to the Dexcom app |
|---|---|---|
| Dexcom app | Must not be connected to this transmitter | Required. It must be installed on the same phone and running the sensor session |
| Start and stop sensor, sensor code, calibration | In Trio | In the Dexcom app |
| Missed readings after a gap | Trio asks the transmitter for them | Filled in only when the Dexcom app asks for them |
| Dexcom Share / Follow / Clarity | Nothing is uploaded to Dexcom Share or Clarity | The Dexcom app uploads, as usual |

!!! warning "Dexcom Follow and Clarity stop in Direct mode"
    Trio does not upload G6 readings to Dexcom Share or Dexcom Clarity, and it does not ask for Dexcom Share credentials. In Direct mode, the Dexcom app is not connected either, so anyone following you in the Dexcom Follow app stops getting readings, and no new data reaches your Clarity reports. Followers can use [Nightscout](../services/nightscout.md) instead.

!!! warning "Only one app can talk to the transmitter in Direct mode"
    In Direct mode, the Dexcom app must not be connected to the same transmitter. If both apps are connected, they interfere with each other and you can lose readings. The Dexcom app's alerts will not reach you in Direct mode, so review Trio's own [Glucose Alarm Limits](../notifications/trio-notifications.md#glucose-alarm-limits) first.

**Step 3**
Read the introduction screen and continue.

**Step 4**
Type the 6-character transmitter ID, or tap "Scan package code" to scan the code on the transmitter box with your camera. The ID is on the transmitter box next to the barcode, and on the back of the transmitter.

![Dexcom G6 Transmitter ID](img/1_dexcom_g6_transmitter_id.png){ width="300px" }
{align=center}

**Step 5**
Choose "Direct" or "Listen to the Dexcom app".

![Dexcom G6 Direct](img/2_dexcom_g6_direct.png){ width="300px" }
{align=center}

**Step 6**
Trio shows where to wear the sensor. Tap "HOW TO APPLY A SENSOR" for step-by-step instructions, then tap "Next". If you are already wearing the sensor, tap "Next".

**Step 7 (Direct only)**
Type the 4-digit code from the adhesive label of the sensor applicator, or tap "Scan applicator code", then tap "Use This Code". Use the code of the applicator you insert. A code from a different applicator makes readings inaccurate.
If your sensor has no code, tap "Start Without a Code". The transmitter then asks for two fingerstick glucose values after warmup, and for one more value each day.

![Dexcom G6 Sensor Code](img/3_dexcom_g6_sensor_code.png){ width="300px" }
{align=center}

**Step 8**
Trio shows "Connecting to your transmitter". The transmitter talks to your phone about once every 5 minutes, so this can take a few minutes. Keep your phone near the transmitter. In Direct mode, iOS shows a Bluetooth pairing request the first time. Tap "Pair" within about a minute.

![Dexcom G6 Pairing](img/4_dexcom_g6_pairing.png){ width="300px" }
{align=center}

**Step 9**
If the sensor is new, Trio shows the warmup screen. You get no glucose readings, alerts, or alarms until warmup ends. Tap "Done".

Warmup takes 2 hours for Dexcom G6 and Dexcom ONE, and 50 minutes for an [Anubis](#anubis-transmitters) transmitter. The CGM settings screen and the home screen show how much warmup time is left. Trio only knows that a transmitter is an Anubis in Direct mode. When Trio listens to the Dexcom app, it may show a 2-hour countdown for an Anubis, but readings start as soon as the transmitter reports that warmup is over.

!!! warning "Do not dose from early readings"
    Trio shows this caution on the warmup screen: do not make insulin decisions from the first readings after warmup, or from readings that do not match how you feel. Use a fingerstick meter instead, and follow the instructions of your care team.

**Step 10**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

#### Changing sensors and transmitters

Open `Settings` > `Devices` > `Continuous Glucose Monitor` and tap "Dexcom G6 / ONE".

- **New sensor (Direct mode):** tap "Stop Sensor Session" if the old session is still running, then tap "Pair New Sensor" and enter the new sensor code. A stopped session cannot be restarted.
- **New sensor (listening to the Dexcom app):** start and stop the sensor in the Dexcom app. Trio will automatically pick it up.
- **New transmitter:** tap "Transmitter Details", then "Pair New Transmitter", and enter the new transmitter ID. You do not need to delete the CGM first. In Direct mode, the current sensor session ends, because the session is stored on the transmitter.
- **Switch between the two modes:** tap "Transmitter Details" and use the "Passive Mode" switch. Before you switch to Direct mode, close the Dexcom app and turn off its Bluetooth access, or delete the app.
- **Delete CGM:** Trio stops reading from the transmitter. The sensor session continues on the transmitter.

#### Anubis Transmitters

An Anubis is a Dexcom G6 transmitter that has been modified by a third party, not by Dexcom. It reports a transmitter lifetime of 180 days instead of the standard 90 days. Trio recognizes it automatically when it connects in Direct mode. You do not need to set anything up. Under "Transmitter Details", the model shows as "Anubis".

With an Anubis, Trio:

- uses a 50-minute warmup instead of 2 hours
- lets you choose how long a sensor session lasts, from 10 to 60 days
- offers a third choice, "Anubis Extra", in the "Bluetooth Channel" setting under "Transmitter Details". This channel is still in test. If readings stop, change back to "Phone App".

!!! warning "Modified transmitters and extended sensor wear"
    Dexcom does not support modified transmitters or wearing a G6 sensor longer than 10 days. Sensor readings can drift the longer you wear a sensor. If a reading does not match how you feel, check it with a fingerstick meter before you make any treatment decision. Talk with your care team before you extend sensor wear. This page is not medical advice.

##### Changing the Sensor Lifetime

The sensor lifetime is called "Session Length" in Trio. The row only appears for an Anubis transmitter in Direct mode. When Trio listens to the Dexcom app, Trio uses the standard 10 days.

1. Open `Settings` > `Devices` > `Continuous Glucose Monitor` and tap "Dexcom G6 / ONE".
1. Tap "Session Length". The default is 10 days.
1. Turn the wheel to a value from 10 to 60 days, then tap "Save".

![Session Length](img/dexcom_g6_session_length.png){ width="300px" }
{align=center}

The new length also applies to the sensor you are wearing now, and Trio shows its new end date before you save. If you choose a length that puts the end in the past, Trio asks you to confirm with "Save Anyway". The current sensor then shows as expired at once, and you get its expiry alerts right away.

!!! info "What Session Length does and does not change"
    Session Length sets when Trio shows the sensor as expired and when it sends the sensor expiry alerts. It does **not** stop the session on the transmitter. If the transmitter keeps sending readings after the end date, Trio keeps receiving them and keeps using them, and shows "Sensor Expired" with a reminder to replace the sensor. To end the session, tap "Stop Sensor Session".

##### Transmitter Battery

An Anubis can run much longer than a standard transmitter, so check its battery from time to time. On the "Dexcom G6 / ONE" settings screen, the "Battery" row in the "Transmitter" section shows **Normal**, **Low**, or **Replace Now**. Tap it to see Voltage A, Voltage B, resistance, temperature, and when Trio last checked.

Voltage B is the number to watch, because it runs down first and decides whether the transmitter can finish a sensor session. In Direct mode, Trio reads the battery about every 2 hours. The row appears after the first reading. When Trio listens to the Dexcom app, the battery row may not appear.

The battery in an Anubis can be replaced, so a low battery does not mean you need a new transmitter. Trio's on-screen messages are written for standard transmitters and say to replace or order a new transmitter.

| Voltage B | What Trio shows | What to do |
|---|---|---|
| Above 2750 mV | Normal | Nothing |
| 2750 mV or lower | Low | Plan a battery replacement. A standard transmitter should last until the end of your current sensor, but a long Anubis session may not. |
| 2700 mV or lower | Replace Now, plus a "Transmitter Battery Very Low" warning | Readings can be missing or late, and the transmitter may stop at any time, even during a session. Replace the battery as soon as possible. If readings stop, use a fingerstick meter. |

#### Calibration (Direct mode)

With a sensor code, the G6 is factory calibrated and does not need calibrations. In Direct mode, the settings screen has a "Calibrate" row that becomes available after warmup. Before you calibrate, Trio shows its guidance. Read it first.

![Before You Calibrate](img/dexcom_g6_before_calibrate.png){ width="32%" }
![How to Calibrate](img/dexcom_g6_how_to_calibrate.png){ width="32%" }
![After You Calibrate](img/dexcom_g6_after_calibrate.png){ width="32%" }
{align=center}

When Trio listens to the Dexcom app, calibrate in the Dexcom app.

#### Read on Apple Watch

When a paired Apple Watch has the Trio watch app installed, the settings screen shows a "Read on Apple Watch" switch. When it is on, the watch connects to the transmitter on its own Bluetooth channel and keeps getting readings when your phone is out of range. The watch only reads glucose. You start, stop, and calibrate sessions on the phone.

Read the on-screen warning before you tap "Turn On": depending on the channel the watch uses, a Dexcom receiver or a pump that gets glucose from the same transmitter can lose its connection and get no readings.

The watch shows the readings it takes itself and uses them for its own glucose alarms, but it does **not** send them to Trio on the iPhone, so Trio does not dose from them.

If you turn on "Upload Watch Readings to Nightscout" (`Settings` > `Devices` > `Smart Watch` > `Apple Watch`, off by default), the watch uploads its readings to [Nightscout](../services/nightscout.md) while your iPhone is not getting readings, so your followers still see them. The watch needs internet for this, through your iPhone, Wi-Fi or cellular.

- - -

### Dexcom G7 / ONE+
As long as the Dexcom G7 or ONE+ app is installed on the same phone, Trio can intercept its glucose readings. When a new G7 or ONE+ sensor is paired to the Dexcom app, Trio will automatically start reading it.

**Step 3**
Tap "Continue" to use the G7/ONE+ as your CGM source

![Dexcom G7 One+](img/1_dexcom_g7_setup.png){ width="300px"  }
{align=center}

**Step 4**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

### Dexcom Share
<!-- TODO: add information on Dexcom Share -->

- - -

### FreeStyle Libre 1 / 2 / 2 Plus
This option can be used to pair a compatible Libre 1, Libre 2, or Libre 2 Plus sensor directly to Trio without going through a separate app like xDrip4iOS. In the in-app menu, it is listed as "FreeStyle Libre 1 / 2 / 2+". For Libre 3 and Libre 3 Plus sensors, see [FreeStyle Libre 3 / 3 Plus](#freestyle-libre-3-3-plus) instead.

**Step 3**
Tap "Libre 2 Direct" to use Libre 2 sensors or "Bluetooth Transmitters" to use Libre 1 sensors with a Miao Miao or other 3rd party transmitter.

![Libre Setup](img/1_libre_setup.png){ width="300px"  }
{align=center}

**Step 4:Libre 2 Direct**
Tap "Pair Sensor" to connect your Libre 2/2+ sensor to Trio

![Libre 2 Setup](img/2_libre2_pairing.png){ width="300px"  }
{align=center}

**Step 4:Bluetooth Transmitters (Libre 1)**
Select your 3rd party transmitter from the list of found devices and tap "Save"

![Libre 1 Setup](img/2_libre1_bluetooth_transmitter.png){ width="300px"  }
{align=center}

**Step 5**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

### FreeStyle Libre 3 / 3 Plus

!!! warning "You must build the `dev` branch to use the FreeStyle Libre 3 / 3 Plus CGM at this time"
    The FreeStyle Libre 3 / 3 Plus CGM is in `dev` and is in open-beta for now. In the in-app menu, it is listed as "FreeStyle Libre 3 / 3+ (Beta)".

!!! warning "Trio starts the sensor, and only one app can read it"
    Trio starts (activates) the sensor itself while pairing, so pair a new sensor that you have not started in another app.
    A Libre 3 sensor answers only to the app that started it. A sensor you start in Trio can no longer be read by the FreeStyle Libre 3 app, and a sensor you already started in the FreeStyle Libre 3 app cannot be paired to Trio.

!!! warning "The FreeStyle Libre 3 app's alarms will not reach you"
    Because Trio reads the sensor directly, the FreeStyle Libre 3 app's low and high glucose alarms are not active while the sensor is paired to Trio.
    Set up Trio's own [Glucose Alarm Limits](../notifications/trio-notifications.md#glucose-alarm-limits) before you rely on this CGM, and consider a remote monitoring option such as Nightscout so someone else can see a low or high that you miss.

!!! warning "Wait until warm-up is completed"
    A newly started sensor warms up for about 60 minutes and reports no glucose during that time. Trio shows the remaining warm-up time on the home screen.
    Before using automated insulin delivery, be sure the warm-up has completed and the readings look reasonable to you.

!!! important "A paid Apple Developer account is required"
    Pairing uses Near Field Communication (NFC), the short-range technology that lets you hold your phone against the sensor to talk to it. NFC is not available when Trio is built with a free Apple Developer account. See [Apple Developer Account](../../../install/build/requirements/apple-developer.md).

**Step 3**
Apply a new sensor to the back of your upper arm. Tap "HOW TO APPLY A SENSOR" if you would like Trio to walk you through it, then tap "Next".

<!-- TODO: add screenshot of the Apply a new Sensor screen -->

**Step 4**
Tap "Start pairing", then hold the back of your phone against the sensor and keep it still. Your phone vibrates once the sensor is paired. If the phone moves away too early, the scan fails and you can try again.

<!-- TODO: add screenshot of the Scan new Sensor screen -->

**Step 5**
Wait for Trio to finish pairing. Trio starts the sensor, connects to it over Bluetooth, and then receives a glucose reading every 5 minutes once warm-up is finished.

<!-- TODO: add screenshot of the pairing progress screen -->

**Step 6**
Write down your Receiver ID, which you will find in the Debug Info section of the Libre 3 CGM settings page. The Receiver ID is the identifier the sensor remembers Trio by, and it is the only way to re-pair a sensor that is already running, for example after you delete the CGM from Trio or reinstall the app. To use it, tap "Recover existing sensor" on the pairing screen and enter the ID. When you re-pair a sensor that is already running, Trio shows "Stabilizing" for a while and does not display glucose readings the sensor itself flags as unreliable.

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

**Step 1**
Disconnect from the Eversense app

    Go to Connect from the main menu and click on the connected sensor.
    
    Press OK to disconnect the transmitter.

**Step 2**
Forget the transmitter from Bluetooth on your phone.

**Step 3**
Select whether you want to pair the Eversense E3 or the Eversense 365.

![Eversense Transmitter type selection](img/1_eversense_transmitter_selection.PNG){ width="300px" }
{align=center}

**Step 4 (only for Eversense 365)**
Log in using your Eversense account. If you do not have an accunt or you forgot your password, the appropriate links are included in this step

![Eversense Account login](img/2_eversense_account_login.PNG){ width="300px" }
{align=center}

**Step 5**
Now put your Eversense transmitter in pairing mode (done by tapping the button 3 times), and wait till your Serial Number shows up on screen.
Click on the found transmitter, accept the pairing prompt (if show), and wait untill the pairing process is completed!

![Eversense Transmitter scanning](img/3_eversense_transmitter_scanning.PNG){ width="300px" }
{align=center}

**Step 6**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

### Accu-Chek SmartGuide

!!! warning "You must build the `dev` branch to use the Accu-Chek SmartGuide CGM at this time"
    The Accu-Chek SmartGuide CGM is in `dev` and is experimental for now

**Step 3**
Wait a minute while Trio is scanning for your Accu-Chek SmartGuide

![Accu-Chek Scanning](img/1_accu-chek-scanning.png){ width="300px" }
{align=center}

**Step 4**
Once Trio has found your Accu-Chek SmartGuide, it prompts you to confirm the Serial Number.
This Serial Number can be found on the twist cap of your applicator.

![Accu-Chek Scanning](img/2_accu-chek_device_found.png){ width="300px" }
{align=center}

**Step 5**
After you've confirmed the Serial Number, Trio will pair and configure your CGM.
It might be the case that iOS asks for a Bluetooth pairing code, this code can be found at the top of the twist cap.
After pairing, be sure to either never remove your CGM from the Bluetooth list or keep the twist cap/pincode somewhere safe.

**Note** you will need this pincode if you want to migrate to a new phone

![Accu-Chek Scanning](img/3_accu-chek_pairing.png){ width="300px" }
{align=center}

**Step 6**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

### Glucose Simulator

!!! warning
    If using a Glucose Simulator, it is important to understand:
     
    - You will only experience the user interface of Trio.
    - Using a Glucose Simulator does not indicate how the app will perform, nor will it give accurate guidance or suggestions for insulin dosing.
    - A Glucose Simulator should **NEVER** be used with a live pump connected to a living person or pet.
    - **Only use a Glucose Simulator if you understand the conditions above.**

**Step 2**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

### Nightscout as CGM
While using Nightscout as a CGM is an option, it should be avoided if possible because it does not keep Trio running in the background like other CGM options.

**Step 2**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

### xDrip4iOS
To use xDrip4iOS as a CGM source, you must build it yourself with the same Apple Developer account you used to build your Trio app. You cannot use Shuggah or a version distributed by someone else's TestFlight. Please see the following for instructions on how to build xDrip4iOS yourself: [link](../../../usage/ecosystem/xdrip4ios.md)

However, if you are using Dexcom G6 or ONE with xDrip4iOS, you can choose the Dexcom G6 option in Trio rather than xDrip4iOS, and Trio will intercept the glucose readings even if you're using Shuggah or someone else's TestFlight of xDrip4iOS.

**Step 2**
Continue to [Connect Watch](smart-watch.md) _OR_ return to [New User Setup](../../new-user-setup.md)

- - -

## Smooth Glucose Value
**Default:** _OFF_  

Smooths CGM readings using [Savitzky-Golay Filtering](https://en.wikipedia.org/wiki/Savitzky%E2%80%93Golay_filter). 

This can help prevent Trio from misinterpreting inaccurate or erratic CGM readings, particularly in situations such as:
- Compression lows – False low readings caused by pressure on the sensor.
- Erratic measurements – Sudden jumps or fluctuations, especially towards the end of a CGM's lifespan.
- Lower-quality CGM data – Smoothing out noise from less accurate or less consistent sensors.

<!-- Update with additional description of Savitzky-Golay filtering -->

- - -
