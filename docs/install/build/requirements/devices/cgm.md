# Compatible CGM

{%
    include-markdown "includes/supported-cgms.md"
     start="<!--include-markdown-supported-cgms-start-->"
     end="<!--include-markdown-supported-cgms-end-->"
%}

## Nightscout

While using Nightscout as a CGM is an option, it should be avoided if possible because it will not keep Trio running in the background like other CGM options. Nightscout does not give Trio a heartbeat, which is the signal that wakes Trio to run a loop cycle while the phone is locked or Trio is in the background. Unless your pump provides a heartbeat, you will have to open Trio manually to make it run loop cycles.

## xDrip4iOS

To use xDrip4iOS as a CGM source, you must build it yourself with the same Apple Developer account you used to build your Trio app. You cannot use Shuggah or a version distributed by someone else's TestFlight. Please see the following for instructions on how to build xDrip4iOS yourself: [link](../../../../usage/ecosystem/xdrip4ios.md)

However, if you are using Dexcom G6 or ONE with xDrip4iOS, you can choose the "Dexcom G6 / ONE" option in Trio instead and pick "Listen to the Dexcom app" during setup. This works even if you're using Shuggah or someone else's TestFlight of xDrip4iOS.

## Dexcom G6 / ONE

![Dexcom G6 sensor and transmitter](img/dexcom-g6.png){width="300"}
{align="center"}

Trio offers two ways to get readings:

- **Direct (Recommended).** Trio talks to the transmitter itself. You start and stop sensor sessions, enter sensor codes, and calibrate in Trio. The Dexcom app must not be connected to the same transmitter, so its alerts will not reach you. Set up Trio's own [Glucose Alarm Limits](../../../../configuration/settings/notifications/trio-notifications.md#glucose-alarm-limits).
- **Listen to the Dexcom app.** Trio listens to the session that the Dexcom G6 or ONE app runs on the same phone. The Dexcom app is required, and you manage sessions, sensor codes, and calibrations there.

You need your transmitter ID for both. Trio does not upload G6 or ONE readings to Dexcom Share, so in Direct mode, Dexcom Follow and Clarity get no new data.

Remember to enable `Upload Glucose` in the Nightscout settings to have *Trio* send glucose to *Nightscout*.

See [Dexcom G6 / ONE setup](../../../../configuration/settings/devices/cgm.md#dexcom-g6-one) for the steps.

!!! warning "Dexcom G5 is no longer supported"
    Trio v1.1.0 cannot use Dexcom G5 transmitters (their IDs start with 4). If you used a G5 in an earlier version of Trio, no CGM is selected after you update.

## Dexcom G7 / ONE+

![Dexcom G7 and Dexcom ONE+ sensors](img/dexcom-g7-one-plus.png){width="300"}
{align="center"}

Trio offers two ways to get readings:

- **Pair the sensor directly.** Trio connects to the sensor itself, using the 4-digit pairing code printed on the sensor applicator, and the Dexcom app is not needed. The Dexcom G7, ONE+, or Stelo app must be removed from the phone (deleted or offloaded) and stay off, because a sensor works with only one app at a time. Trio then issues the glucose and sensor alerts, and can upload to Dexcom Share so followers keep seeing your glucose in the Dexcom Follow app.
- **Use with the Dexcom app instead.** Trio reads from the Dexcom app on the same phone, as earlier versions of Trio did. The Dexcom app must stay installed. When a new sensor is started in the Dexcom app, Trio automatically starts reading it.

See [Dexcom G7 / ONE+ / Stelo setup](../../../../configuration/settings/devices/cgm.md#dexcom-g7-one-stelo) for the steps.

!!! warning "Direct pairing changes who alerts you"
    When Trio is paired with the sensor directly, the Dexcom app's alerts no longer reach you. Set up Trio's own [Glucose Alarm Limits](../../../../configuration/settings/notifications/trio-notifications.md#glucose-alarm-limits) and check that iOS lets Trio's notifications through before you rely on this CGM.

### Dexcom Stelo

![Dexcom Stelo sensor](img/dexcom-stelo.png){width="300"}
{align="center"}

!!! warning "Stelo is labeled for people who do not use insulin"
    Dexcom sells Stelo over the counter and labels it for adults who do not use insulin. Talk with your care team before using Stelo readings for automated insulin delivery. If you pair the sensor directly, the Stelo app has to be removed from the phone and its alerts will not reach you, so set up Trio's own [Glucose Alarm Limits](../../../../configuration/settings/notifications/trio-notifications.md#glucose-alarm-limits).

Stelo works with both options described [above](#dexcom-g7-one).

## Glucose Simulator

The Glucose Simulator adds artificial CGM readings to the screen so you can see how your readings might look in the app. When using this CGM option, you cannot manually influence the readings shown to reflect a desired glucose response. Actions taken by the Trio algorithm also do not affect the CGM readings in the Glucose Simulator. They are for visual purposes only. For this reason, using the Glucose Simulator will not help you understand how the algorithm influences blood sugars.

!!! warning
    
    ***The Glucose Simulator should never be used in conjunction with a live pump connected to a person (or animal).***

## FreeStyle Libre 1 / 2 / 2 Plus

![FreeStyle Libre 2 sensor](img/libre-1-2.png){width="300"}
{align="center"}

Libre 2 and Libre 2 Plus sensors connect directly to Trio. Libre 1 sensors need a third-party transmitter. Trio cannot start these sensors, so you start them outside Trio first. See [FreeStyle Libre 1 / 2 / 2 Plus setup](../../../../configuration/settings/devices/cgm.md#freestyle-libre-1-2-2-plus) for the steps.
For Libre 3 and Libre 3 Plus sensors, see [FreeStyle Libre 3 / 3 Plus](#freestyle-libre-3-3-plus).

!!! info "Libre 2 Direct not supported with a FREE Apple Developer Account"
    Pairing a Libre 2 / 2 Plus sensor directly (Libre 2 Direct) requires *Near Field Communication (NFC)* tag reading.  
     ❌ This capability is not available when building Trio with a **free** Apple Developer Account.  
     ✅ Libre 1 and Libre 2 / 2 Plus sensors read through a third-party transmitter do not use your phone's NFC and can be used with a free account.  

!!! info "Libre 2 / 2 Plus from outside Europe: new in Trio 1.1.0"
    Libre 2 and Libre 2 Plus sensors from outside Europe, including the US, can now be used. They have had less testing with Trio than European sensors. The first time you pair one, your phone needs an internet connection.

### Supported Sensors

{% include-markdown "includes/supported-cgms.md"
	dedent=true
	start="<!--include-markdown-supported-freestyle-sensors-start-->"
	end="<!--include-markdown-supported-freestyle-sensors-end-->"
%}

### Unsupported Sensors

{%
    include-markdown "includes/supported-cgms.md"
      start="<!--include-markdown-unsupported-freestyle-sensors-start-->"
      end="<!--include-markdown-unsupported-freestyle-sensors-end-->"
%}

## FreeStyle Libre 3 / 3 Plus

![FreeStyle Libre 3 sensor](img/libre-3.png){width="300"}
{align="center"}

!!! warning "Only One App Can Read the Sensor"
    
    **A sensor started in Trio can no longer be read by the FreeStyle Libre 3 app, and a sensor started in the FreeStyle Libre 3 app cannot be paired to Trio. If you want to switch to a different Trio or Loop app, though, you can enter the Receiver ID in the new app from the Libre 3 driver in whichever app started the sensor (Trio or Loop).**
    **This also means the FreeStyle Libre 3 app's low and high glucose alarms are not active while the sensor is paired to Trio, so set up Trio's own [Glucose Alarm Limits](../../../../configuration/settings/notifications/trio-notifications.md#glucose-alarm-limits). LibreLinkUp and LibreView are also not accessible, so look to use Nightscout, Tidepool, and Loop Follow instead.**

Trio supports both the FreeStyle Libre 3 (14 days) and the FreeStyle Libre 3 Plus (15 days) sensors, in all regions.
The sensor is paired to Trio via NFC and then uses a direct Bluetooth connection to receive readings every minute, though it uses only one reading every five minutes. The one-minute readings are still viewable in the Libre 3 driver, though.

!!! info "FreeStyle Libre 3 / 3 Plus not supported with a FREE Apple Developer Account"
    Pairing requires *Near Field Communication (NFC)* tag reading.  
     ❌ This capability is not available when building Trio with a **free** Apple Developer Account.  
     You need a **paid** Apple Developer Account for that. See [Apple Developer Account](../apple-developer.md).

## Eversense E3 / 365

![Eversense E3 and 365 transmitters, and the sensor placed under the skin](img/eversense.png){width="300"}
{align="center"}

!!! warning "Internet Required for First Use"
    
    **Internet access is required only for the initial Eversense login when pairing the transmitter to Trio; afterward, an internet connection is no longer required for readings to populate.**

Trio supports both the Eversense E3 (90 days & 180 days) and the Eversense 365 (full year) transmitters. 

## Accu-Chek SmartGuide

![Accu-Chek SmartGuide sensor](img/accu-chek.png){width="300"}
{align="center"}

Trio supports the Accu-Chek SmartGuide CGM. This is a 14-day CGM from Roche.
It requires 2 calibrations: one after 12h and one 0.5-2.5h after the first calibrations.
These calibrations are required, but can be done within Trio.

You can use this CGM with one Trio (including calibrating the CGM) or use it along side the official [SmartGuide app](https://apps.apple.com/nl/app/accu-chek-smartguide-app/id6503455257) and [SmartGuide Predict app](https://apps.apple.com/nl/app/accu-chek-smartguide-predict/id6504021989). 

## Syai Ultra

![Syai Ultra sensor](img/syai-ultra.png){width="300"}
{align="center"}

!!! warning "Syai account and internet required for pairing"
    
    **You sign in to your own Syai account (the same one used in the official Syai app) during setup, and Trio gets the sensor's calibration from Syai while pairing, so you need internet access to pair a sensor.**

!!! warning "Only one app can read the sensor"
    
    **The sensor talks to only one device at a time, so you cannot run the official Syai app alongside Trio. Stay signed out of the Syai app while Trio is using the sensor.**

Trio supports the Syai Ultra (X1) sensor, which connects directly to Trio over Bluetooth. Sensors sold under the older "Syai Tag" name have not been tested and may not work.
