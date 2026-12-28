## Build with Xcode Cloud

*Xcode Cloud* is *Apple's* own build service. It can build the *Trio* app and send it to *TestFlight*, the same way the `4. Build Trio` action does on *GitHub*. You set it up once from your iPhone. You do not need a Mac.

Use it when *GitHub* cannot build for you. *GitHub* often has no Mac computer free for free accounts, and a build then waits for hours or fails with `The job was not acquired by Runner`. Your *Apple Developer* account includes 25 hours of *Xcode Cloud* each month. A single build uses a small part of that.

!!! warning "New and still in testing"
    Building *Trio* with *Xcode Cloud* is new. The setup uses a shortcut and a form made by the community. They use parts of *App Store Connect* that *Apple* has not published, so *Apple* could change them and the setup could stop working. If that happens, nothing is broken: keep building with *GitHub*, or set up *Xcode Cloud* once with *Xcode* on a Mac.

!!! danger "Before you start"
    * In *TestFlight*, open *Trio* and [turn off automatic updates](install-from-testflight.md#disable-automatic-install-from-testflight){: target="_blank" }, so that you choose when a new build is installed on your phone
    * Have another way to manage your diabetes ready before you install a new build, as for any update

### Who can use this

This is for you if you already build *Trio* with a browser, so that *Trio* is in your *TestFlight*. If you have never built *Trio*, follow the [Browser Build Overview](browser-build-overview.md){: target="_blank" } first. *Xcode Cloud* uses the same *App Store Connect* app, Identifiers and App Group.

You need:

* your <code>Trio</code> `fork`, and the name in its web address: the part between `github.com/` and `/Trio`
* the *Apple* Account you use to build *Trio*
* no agreements waiting for you at *Apple*. In [*App Store Connect*](https://appstoreconnect.apple.com){: target="_blank" }, open `Business` and accept any that are waiting. Otherwise you may be stopped later
* an iPhone with the *Safari* and *Shortcuts* apps. On a computer, you can use a bookmark instead: see [No iPhone at hand](#no-iphone-at-hand)

Your `fork` must contain the folder `ci_scripts`. *Xcode Cloud* cannot build *Trio* without it. The form checks this for you and stops if the folder is missing.

!!! important "Which versions of *Trio* can be built this way"
    Older versions of *Trio* do not have the `ci_scripts` folder. Until a released version includes it, the form stops for `main`. Do not switch to the development version only to use *Xcode Cloud*. Read [Build Dev with Browser](build-dev-with-browser.md){: target="_blank" } first to see what running `dev` means.

### What the setup does

The shortcut opens a form on the *App Store Connect* website, in your own browser. The form:

* connects your <code>Trio</code> `fork` to *Xcode Cloud*
* creates a workflow that builds *Trio* for *TestFlight*
* looks up your highest build number in *TestFlight*, so that the new builds continue after it

It works with the sign-in you already have in *Safari*. It never sees your password, and your team ID is found for you. Only open the guide from the link on this page, never from a link or file that someone sent you.

### Set up Xcode Cloud

Open the guide on your iPhone in *Safari* and keep this page open beside it:

* [Build *Trio* with *Xcode Cloud*](https://loopkit.github.io/xcode-cloud-setup/trio/){: target="_blank" }

The guide has the buttons you need. These are its steps:

1. **Update your `fork`.** On *GitHub*, open your <code>Trio</code> `fork`, tap `Sync fork`, then `Update branch`
1. **Add the shortcut.**
    * Tap `Download the shortcut` in the guide, then `Download`. It can look as if nothing happened, but you do not need to tap it again
    * Open the *Files* app, then `Downloads`, and tap **Set Up Trio Builds**
    * The *Shortcuts* app opens. Tap `Add Shortcut`. If you then see a list of actions, tap `Done` and do not change anything
    * Open the *Settings* app and go to `Apps`, `Shortcuts`, `Advanced`. Turn on `Allow Running Scripts`. You can turn it off again when you finish
1. **Sign in to *App Store Connect*.** Tap `Open App Store Connect` in the guide and sign in with the *Apple* Account you use to build *Trio*. Stay on that page
1. **Run the shortcut on that page.**
    * Tap the menu button beside the address, then `Share`. On older iPhone software, `Share` is at the bottom of the screen. Tap `View More` if you see it, then choose **Set Up Trio Builds**. If it is not in the list, the shortcut has not been added yet
    * When it asks for your *GitHub* username, enter the name from your `fork`'s web address. For `https://github.com/my-name/Trio`, that is `my-name`.
    * Choose `main` (the released version) or `dev` (the development version)
    * Your iPhone asks whether the shortcut may connect to `api.github.com` and to `apple.com`. Tap `Allow` each time. It uses *GitHub* to look for the `ci_scripts` folder in your `fork`, and *Apple's* site to show the form
1. **Check.** In the form, tap `Check`. This looks everything up and changes nothing
    * If it says your `fork` has no build script, sync your `fork` as in step 1 and run the shortcut again
    * If it shows `Connect GitHub`, tap that. *GitHub* opens. If it shows a list of accounts, choose the one that has your <code>Trio</code> `fork`. Then choose `Only select repositories`, select `Trio`, and tap `Install`
    * When it says *Xcode Cloud* is connected, go back to the form with *Safari's* tabs button, not the back button, and tap `Check` again. If the form is gone, run the shortcut again
1. **Set up.** Tap `Set up Xcode Cloud` and wait for `Done`

### Build

1. In the same form, tap `Start a build`
1. When the build finishes, [add it to your *TestFlight* group](#add-the-build-to-your-testflight-group). Until you do, it does not show up on your phone
1. Install it from *TestFlight* when you are ready: see [Install Trio from TestFlight](install-from-testflight.md){: target="_blank" }

To watch the build, open [*App Store Connect*](https://appstoreconnect.apple.com/apps){: target="_blank" }, choose your *Trio* app, then `Xcode Cloud`.

!!! important "Builds do not start by themselves"
    *Xcode Cloud* only builds when you start a build. A *TestFlight* build expires after 90 days, so build again before then. Put a reminder in your calendar to build every month.

    To build again later: sync your `fork`, run the shortcut the same way, tap `Check`, then `Start a build`. When it finishes, add the new build to your *TestFlight* group.

### Add the build to your TestFlight group

*TestFlight* only offers a build to the people in a group that has that build. You must add every *Xcode Cloud* build to your group yourself. This is *Apple's* rule, even if your group has `Enable automatic distribution` checked: that setting does not include *Xcode Cloud* builds.

1. Open [*App Store Connect*](https://appstoreconnect.apple.com/apps){: target="_blank" } and choose your *Trio* app
1. Open the `TestFlight` tab and wait until the new build is in the list
1. Under `Internal Testing`, choose your group. This is the group you made when you first set up *Trio*: see [Configure *TestFlight* Group for the App](actions/prepare-testflight.md#configure-testflight-group-for-the-app){: target="_blank" }
1. Tap the plus button next to `Builds` and add the new build

After a few minutes, the build is in the *TestFlight* app for everyone in the group.

### Turn off your GitHub build

Once a build from *Xcode Cloud* is on your phone, turn off the *GitHub* build. If you use both, two builds could get the same build number, and *TestFlight* refuses the second one.

In your `fork` on *GitHub*, open `Actions`, choose `4. Build Trio`, tap the `...` menu, then `Disable workflow`. To build with *GitHub* again later, choose `Enable workflow` in the same place.

If you do switch between the two:

* Do not run a *GitHub* build and an *Xcode Cloud* build at the same time
* *Xcode Cloud* counts its own build numbers and does not see your *GitHub* builds. After a *GitHub* build, set the next number before you build with *Xcode Cloud* again: in *App Store Connect*, choose your *Trio* app, then `Xcode Cloud`, `Settings`, `Build Number`, and set `Next Build Number` above the highest build number you see in *TestFlight*. Otherwise *Xcode Cloud* builds the app and *TestFlight* then refuses the upload

Going the other way needs nothing: a *GitHub* build continues after the highest build number, including those from *Xcode Cloud*.

### Customizations

*Xcode Cloud* uses the code in your `fork`, including any changes you committed to it, and applies the files in its `patches` folder. A patch that does not apply stops the build.

!!! warning "Customizations in `build_trio.yml` are not included"
    The `build_trio.yml` file has instructions that only *GitHub* follows. If you added [Customizations](browser-customizations.md){: target="_blank" } there, *Xcode Cloud* skips them without telling you, and you get *Trio* without your changes. To keep them, build with *GitHub*.

### No iPhone at hand

On a computer, the guide offers a bookmark in place of the shortcut. Open its section **No iPhone handy, or the shortcut doesn't work?** and follow the steps there. The bookmark opens the same form. It cannot look for the `ci_scripts` folder, so make sure your `fork` is up to date first.

### If something goes wrong

* **The form says your `fork` has no build script:** your `fork` is not up to date, or its version of *Trio* does not support *Xcode Cloud* yet. Sync your `fork` and try again
* **The form stops with an error:** nothing was broken. Tap `Check` again. If the *Xcode Cloud* setup was already created, the form continues from there
* **The build fails in *Xcode Cloud*:** open the build in *App Store Connect* and look at the step that failed. Ask for help with that message: see [Where to Get Help with Browser Build](browser-build-errors.md#where-to-get-help-with-browser-build){: target="_blank" }
* **The build finished but is not in the *TestFlight* app on your phone:** [add it to your *TestFlight* group](#add-the-build-to-your-testflight-group)
* **You would rather go back:** use `4. Build Trio` on *GitHub* again. If you turned it off, [enable it first](#turn-off-your-github-build)
