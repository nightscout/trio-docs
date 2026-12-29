## Build with Xcode Cloud

*Xcode Cloud* is *Apple's* own build service. It builds the *Trio* app from your `fork` on *GitHub* and sends it to *TestFlight*. You set it up once, on your iPhone. You do not need a Mac, and it is included with your paid *Apple Developer* account.

Use it when *GitHub* cannot build for you. *GitHub* often has no Mac computer free for free accounts, and a build then waits for hours or fails with `The job was not acquired by Runner`.

!!! warning "This method is new, December 2026"
    Few people have used it so far, and the steps may change. The setup uses parts of *App Store Connect* that *Apple* has not published, so it could stop working. If that happens, you can still build with *GitHub*. If you get stuck, see [Where to Get Help with Browser Build](browser-build-errors.md#where-to-get-help-with-browser-build){: target="_blank" }.

!!! important "For now, this works only with the `dev` branch"
    `dev` is the development version of *Trio*. The released version, `main`, does not have the files *Xcode Cloud* needs yet. Do not switch to `dev` only to use *Xcode Cloud*. Read [Build Dev with Browser](build-dev-with-browser.md){: target="_blank" } first to see what running `dev` means.

### Know this before you start

* **The app expires 90 days after it was built.** Set a calendar reminder to build every month
* **Each build goes to everyone in your *TestFlight* group.** If automatic updates are on, a phone can install it without asking. [Turn them off](install-from-testflight.md#disable-automatic-install-from-testflight){: target="_blank" } on every phone that gets your builds
* **Builds do not start by themselves.** You sync your `fork` and start each one
* **Customizations in `build_trio.yml` are left out.** Nothing tells you, and this can change how *Trio* doses insulin. Only changes committed to the code in your `fork`, and files in its `patches` folder, are used. If you added [Customizations](browser-customizations.md){: target="_blank" } to `build_trio.yml`, keep building with *GitHub*
* **Do not keep using both methods.** A *GitHub* build and an *Xcode Cloud* build could get the same number, and *TestFlight* refuses the second one. The last step in the guide shows how to turn off the *GitHub* build
* **Install over the *Trio* app you have.** Do not delete it first, or you lose your settings
* **Have another way to manage your diabetes ready** before you install a new build, as for any update

### Set up Xcode Cloud

This is for you if you already build *Trio* with a browser, and *Trio* is in your *TestFlight*. If you have never built *Trio*, start with the [Browser Build Overview](browser-build-overview.md){: target="_blank" }.

1. In *TestFlight*, open *Trio* and turn off `Automatic Updates`
1. Sign in to [*App Store Connect*](https://appstoreconnect.apple.com){: target="_blank" }, open `Business`, and accept any agreement that is waiting. Otherwise you may be stopped later
1. On your iPhone, open this guide in *Safari* and follow its steps: [Build *Trio* with *Xcode Cloud*](https://loopkit.github.io/xcode-cloud-setup/trio/){: target="_blank" }

Keep this page open too. The sections below help with the steps where people get stuck.

#### Add the shortcut

* After you tap `Download`, it can look as if nothing happened. Do not tap it again. Open the *Files* app, then `Downloads`, and tap **Set Up Trio Builds**
* When it asks for your *GitHub* username, enter the name from your `fork`'s web address. For `https://github.com/my-name/Trio`, that is `my-name`. If your `fork` belongs to a *GitHub* organization, this is the organization's name
* If you see a list of actions after you tap `Add Shortcut`, tap `Done` and do not change anything

#### Find Share in Safari

Tap the menu button beside the address, then `Share`. On older iPhone software, `Share` is at the bottom of the screen. If you do not see **Set Up Trio Builds**, tap `View More` and scroll to the bottom.

Run the shortcut on the page that lists your apps. Do not open your *Trio* app there.

#### Connect GitHub

If the form shows `Connect GitHub`, tap it. On the *GitHub* pages that follow:

1. Tap `Authorize`
1. If you see a list of accounts, tap the one that has your <code>Trio</code> `fork`
1. Choose `Only select repositories`, then select `Trio`
1. Tap `Install`

When it says *Xcode Cloud* is connected, go back to the form with *Safari's* tabs button, not the back button. If the form is gone, run the shortcut again.

If *Xcode Cloud* is already connected for another app, you see a settings page instead. Under `Repository access`, add `Trio`, keep what is already there, and tap `Save`.

### Find the build in TestFlight

When the build finishes, *Trio* appears in *TestFlight*. Install it when you are ready: see [Install Trio from TestFlight](install-from-testflight.md){: target="_blank" }.

!!! warning "Is the build not in *TestFlight*?"
    You may have an old shortcut. Shortcuts downloaded before December 29, 2026 did not send builds to your *TestFlight* group.

    1. [Replace the old shortcut](#replace-an-old-shortcut)
    1. Run the new one and tap `Check`
    1. Tap `Send builds to my TestFlight group`. You only do this once

    This works for new builds. To get a build you already made, [add it by hand](#add-a-build-by-hand).

#### Add a build by hand

Do this for a build made with an old shortcut, or if the form says it could not send builds to your group.

1. Open [App Store Connect / Apps](https://appstoreconnect.apple.com/apps){: target="_blank" } and choose your *Trio* app
1. Open the `TestFlight` tab
1. Under `Internal Testing`, choose your group
1. Tap the plus button next to `Builds` and add the new build

### Build again

Build once a month, and when there is a new version:

1. On *GitHub*, open your <code>Trio</code> `fork`, choose the branch you build, tap `Sync fork`, then `Update branch`
1. In *Safari*, open *App Store Connect*, run the shortcut, tap `Check`, then `Start a build`
1. Install the build from *TestFlight*, and set your next reminder

### Replace an old shortcut

The shortcut does not update itself. Replace it when the form does not match the guide. This does not change your *Trio* app, your builds, or your setup at *Apple* and *GitHub*.

1. In the *Shortcuts* app, touch and hold **Set Up Trio Builds**, then tap `Delete`
1. In the *Files* app, open `Downloads` and delete any file with the same name, so that you do not add the old one again
1. Follow only the step "Add the shortcut" in the [guide](https://loopkit.github.io/xcode-cloud-setup/trio/){: target="_blank" }

### If something goes wrong

* **The form says your `fork` has no build script:** sync the branch you build, then run the shortcut again. If you chose `main`, *Trio's* released version does not have the script yet
* **The form cannot look something up:** tap `Check` again before you type a number yourself
* **A customization stops the build:** a file in your `patches` folder does not fit this version of *Trio*. Remove or replace it, then build again
* **The build fails for another reason:** in *App Store Connect*, open your *Trio* app, then `Xcode Cloud`, and look at the step that failed. Include that message when you [ask for help](browser-build-errors.md#where-to-get-help-with-browser-build){: target="_blank" }
* **You want to build with *GitHub* again:** in your `fork`, open `Actions`, then `4. Build Trio`, and choose `Enable workflow`
