# LoopFollow

*LoopFollow* is a separate, open-source app for following someone who uses *Trio*. Caregivers use it to watch glucose and looping data and to get alarms. If the *Trio* user allows it, they can also send remote commands to *Trio*.

!!! info "Learn more about LoopFollow"
    - [LoopFollow documentation](https://loopfollowdocs.org/)
    - [LoopFollow on GitHub](https://github.com/loopandlearn/loopfollow/)
    - [Facebook Group Support](https://www.facebook.com/groups/loopfollowlnl_)

## What LoopFollow Does

- **Shows *Trio*'s data.** *LoopFollow* reads what *Trio* uploads to *Nightscout*: glucose, forecasts, insulin, carbs, overrides, temp targets, pump and phone status, and more. *Trio* must be [uploading to *Nightscout*](../../configuration/settings/services/nightscout.md).
- **Sounds alarms.** For example, for high or low glucose, missed readings, or when *Trio* has not looped for a while.
- **Sends remote commands** with *Trio* Remote Control: meals, boluses, temp targets and overrides. Commands travel as encrypted Apple push notifications. *LoopFollow* also needs *Nightscout* for this, because it reads the details it needs to reach the *Trio* phone from the profile that *Trio* uploads there.

## Versions

Use the latest version of *LoopFollow* **and** the latest version of *Trio*, each built from its `main` branch. Keep both apps updated; older versions may not work together.

## Set Up

1. **Build *LoopFollow*.** See [LoopFollow build options](https://loopfollowdocs.org/build/build-options/).
2. **Connect *LoopFollow* to your *Nightscout* site.** Use a *Nightscout* token with read access rather than your API secret. Read access is all *LoopFollow* needs, including for *Trio* Remote Control. See [LoopFollow setup](https://loopfollowdocs.org/setup/lf-setup/).
3. **Optional: set up remote control.**
    - On the *Trio* phone, turn on Remote Control and copy the shared secret: see [Remote Control](../../configuration/settings/features/remote-control.md).
    - In *LoopFollow*, enter the shared secret and your Apple push notification (APNS) key: see [LoopFollow: Trio Remote Control](https://loopfollowdocs.org/remote/remote-control-trio/).

!!! warning "Keep the shared secret private"
    The shared secret is what lets a *LoopFollow* phone send commands to *Trio*, including boluses. Do not post it, share screenshots of it, or store it anywhere others can read it.

## Following More Than One Person

Each copy of *LoopFollow* follows one person. To follow up to three people, also build [LoopFollow_Second](https://github.com/loopandlearn/LoopFollow_Second) and [LoopFollow_Third](https://github.com/loopandlearn/LoopFollow_Third), and set up each copy for the person it follows. See [LoopFollow: Multiple Copies](https://loopfollowdocs.org/build/lf-browser-build/#multiple-copies-of-loopfollow) for more info.

## Remote Control Safety

!!! danger "Remote commands deliver real insulin"
    - Only send commands with the *Trio* user's consent or, for a child, the consent of their parent or caregiver, who may be managing care remotely, including at school.
    - Check current glucose, insulin on board (IOB) and carbs on board (COB) before sending a bolus or meal.
    - Know how to reach the *Trio* user or their caregiver if assistance is needed, especially when the user is alone or away from home.
    - Talk with your care team about how remote commands fit into your diabetes plan.

*Trio* checks every remote command before acting on it. It rejects commands that:

- are more than 10 minutes old,
- would go over *Trio*'s Max Bolus, Max IOB or Max Carbs settings, or
- could double up with a bolus or carb entry made after the command was sent.

When *Trio* rejects a command, *LoopFollow* gets a message starting with **Command rejected:** that explains why. *Trio* uploads the treatments that remote commands create to *Nightscout*, the same as any other treatment.

The *Trio* user stays in control: turning off `Enable Remote Control` in *Trio* stops all remote commands.

For details on each command and on troubleshooting, see [Remote Control](../../configuration/settings/features/remote-control.md) and the [LoopFollow documentation](https://loopfollowdocs.org/remote/remote-control-trio/).
