# xDrip4iOS

*xDrip4iOS* is a separate, open-source app that connects to many CGM sensors and transmitters. *Trio* can use *xDrip4iOS* as its CGM source: *xDrip4iOS* reads your sensor, then shares each glucose reading with *Trio* on the same iPhone.

!!! info "Learn more about xDrip4iOS"
    - [xDrip4iOS documentation](https://xdrip4ios.readthedocs.io/)
    - [Supported CGM systems](https://xdrip4ios.readthedocs.io/en/latest/reference/supportedSystems/)
    - [xDrip4iOS on GitHub](https://github.com/JohanDegraeve/xdripswift)
    - [Facebook Group Support](https://www.facebook.com/groups/853994615056838)

!!! tip "Using a Dexcom G6 or ONE?"
    If you use *xDrip4iOS* with a Dexcom G6 or ONE, you can select `Dexcom G6 / ONE` as the CGM in *Trio* instead of `xDrip4iOS`. *Trio* will then read glucose directly from the transmitter. This works even with a copy of *xDrip4iOS* that you did not build yourself.

    Several other sensors can also connect to *Trio* directly, without a separate app. See [CGM settings](../../configuration/settings/devices/cgm.md).

## Requirements

- **Build *xDrip4iOS* yourself, with the same Apple Developer account you used for *Trio*.** The two apps share readings through *Trio*'s App Group, and that App Group belongs to your Apple Developer account. You cannot use Shuggah or a copy of *xDrip4iOS* from someone else's TestFlight.
- **Give both apps the *Trio* App Group.** The *Trio* App Group is `group.org.nightscout.TEAMID.trio.trio-app-group`, where `TEAMID` is your Apple Developer Team ID. Do not create a different App Group for this. When you build *xDrip4iOS*, follow its build instructions for sharing with *Trio*, which include adding the *Trio* App Group to the *xDrip4iOS* identifiers. If the App Group is wrong, no readings reach *Trio*.
- **Install both apps on the same iPhone.**

## Set Up

1. In *xDrip4iOS*, connect your CGM and confirm that readings appear.
2. In *xDrip4iOS*, go to `Settings` > `Sharing and Services` > `OS-AID Share` and select **Trio**.
    - Leave `Share Smoothed Data` off. If you want smoothing, use *Trio*'s own [Smooth Glucose Value](../../configuration/settings/devices/cgm.md#smooth-glucose-value) setting.
3. In *Trio*, go to `Settings` > `Devices` > `Continuous Glucose Monitor` and select `xDrip4iOS`.
4. Check that the glucose value and the time of the latest reading in *Trio* match *xDrip4iOS* before you rely on them.

With *xDrip4iOS* version 7.0.0 or newer, *Trio* also shows sensor details such as sensor state and time remaining.

## Heartbeat: What Keeps Trio Looping

*Trio* needs a regular signal, called a heartbeat, to wake up and run a loop cycle while the phone is locked or *Trio* is in the background. A heartbeat is required for closed loop.

With *xDrip4iOS*, the heartbeat works like this:

- When *xDrip4iOS* is connected **directly to a Bluetooth CGM**, it shares that transmitter's address with *Trio*. *Trio* then connects to the same transmitter, and each new reading wakes *Trio*. On *Trio*'s xDrip4iOS screen, **Heartbeat** shows **Enabled**. Tap it to see the transmitter's address.
- When *xDrip4iOS* is in **follower mode** (for example, following *Nightscout* or Dexcom Share instead of a sensor), there is no transmitter for *Trio* to connect to. **Heartbeat** shows **Not used**, and *Trio* may not loop while it is in the background.

There is nothing to turn on in *Trio* for the heartbeat. The `Heartbeat` option under `Keep-alive` in *xDrip4iOS* is a different feature: it helps *xDrip4iOS* itself check for new readings in follower mode, and it does not wake *Trio*.

!!! warning "Check that Trio is looping"
    After setup, lock your phone for a while, then confirm in *Trio* that loop cycles kept running. If **Heartbeat** shows **Not used** on *Trio*'s xDrip4iOS screen, do not expect *Trio* to loop reliably in the background.

## Troubleshooting

If readings appear in *xDrip4iOS* but not in *Trio*:

- Check that `OS-AID Share` in *xDrip4iOS* is set to **Trio**.
- Check that both apps were built with the same Apple Developer account and the *Trio* App Group. Per the *xDrip4iOS* documentation, the App Group cannot be changed after the apps are installed, so fixing it means rebuilding.
- Check that `xDrip4iOS` is the CGM selected in *Trio*.

For anything about connecting a sensor, calibration or *xDrip4iOS* settings, see the [xDrip4iOS documentation](https://xdrip4ios.readthedocs.io/).
