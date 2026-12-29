## Build with *Xcode* Cloud

*Apple* can build the *Trio* app from your copy of *Trio* at *GitHub* and send it to *TestFlight*. You do the setup once, on your iPhone. You do not need a Mac. It is included with a paid *Apple Developer* account.

!!! warning "This Method Is New, December 2026"
    Only a few people have used it so far, and the steps may change. The setup uses parts of *Apple*'s websites that *Apple* has not published, so it could stop working. If you get stuck, [ask for help](browser-build-errors.md#where-to-get-help-with-browser-build){: target="_blank" }.

!!! important "For Now, This Works Only with the `dev` Branch"
    `dev` is the development version of *Trio*. The released version, `main`, does not have the files *Xcode* Cloud needs yet. Do not switch to `dev` only to use *Xcode* Cloud. Read [Build Dev with Browser](build-dev-with-browser.md){: target="_blank" } first to see what running `dev` means.

## Know This Before You Start

* **The app expires 90 days after it was built.** Put a reminder in your calendar to build again every month
* **Each build goes to everyone in your *TestFlight* group.** A phone with Automatic Updates turned on can install it without asking. Turn that off in the *TestFlight* app on every phone that gets your builds
* **No build starts by itself.** You update your fork and start each build
* **Customizations may be left out.** Only those in the code of your fork, or in its `patches` folder, are used. If you added [customizations](browser-customizations.md){: target="_blank" } by editing `build_trio.yml`, your app is built without them, and nothing tells you. This can change how *Trio* doses insulin. To keep them, build with *GitHub*
* **If you already build with a browser, do not keep using both methods.** Two builds could get the same number, and *TestFlight* refuses the second one. The setup guide tells you how to turn off the *GitHub* build

If you already use the *Trio* app, install over it. Do not delete the app first. Your settings and history are kept, and your pump and CGM stay connected. Have another way to manage your diabetes ready, as for any update.

## Set Up *Xcode* Cloud

This is for you if you build with a browser, and the *Trio* app is in your *TestFlight* app. If you have never built *Trio*, start with the [Browser Build Overview](browser-build-overview.md){: target="_blank" }.

1. In the *TestFlight* app, open your *Trio* app and [turn off **Automatic Updates**](install-from-testflight.md#disable-automatic-install-from-testflight){: target="_blank" }. Do this on every phone that gets your builds
1. Sign in to [App Store Connect](https://appstoreconnect.apple.com){: target="_blank" }, open **Business**, and accept any agreement that is waiting. Otherwise you may be stopped later
1. On your iPhone, follow the steps in [Build Trio with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/trio/){: target="_blank" }

Keep this page open too. The sections below help with steps where testers got stuck.

### Find Share in Safari

The guide asks you to tap Share. In Safari, look at the bottom of the screen for the Share button: a square with an arrow pointing up.

* **If you see it**, tap it
* **If you do not see it**, it is in a menu:
    * iOS 27: tap the button with lines, to the left of the address, then **Share**
    * iOS 26: tap the button with three dots, to the right of the address, then **Share**

![the button to tap in Safari: the Share button if you see it, or the menu button on iOS 27 or iOS 26](img/xcode-cloud-share.png){width="750"}
{align="center"}

A list opens. Tap **Set Up Trio Builds**. If you do not see it, tap **View More** and scroll to the bottom. If it is still not there, [add the shortcut](#add-the-shortcut) first.

### Add the Shortcut

* After you tap Download, it can look as if nothing happened. You do not need to tap it again. Open the Files app, then Downloads, and tap the file. It is called **Set Up Trio Builds**
* When it asks for your *GitHub* username, enter the name from your fork's web address. For `https://github.com/my-name/Trio`, that is `my-name`. If your fork belongs to a *GitHub* organization, this is the organization's name
* After you tap Add Shortcut, you may see a list of actions. Tap **Done** and do not change anything
* When the guide sends you to App Store Connect, stay on the Apps page while you run the shortcut. Do not open your *Trio* app there

### Replace an Old Shortcut

The shortcut on your iPhone does not update itself. When the setup guide changes, you need to delete the old shortcut and download the new one. Do this when an announcement tells you to, or when the form does not match the guide.

Deleting the shortcut is safe. It does not change your *Trio* app, your builds, or what you set up at *Apple* and *GitHub*.

1. Open the Shortcuts app and find **Set Up Trio Builds**
1. Touch and hold the shortcut, tap **Delete**, then tap **Delete Shortcut**
1. Open the Files app, then Downloads. Delete any file with the same name, so you do not add the old shortcut again by mistake
1. Open [Build Trio with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/trio/){: target="_blank" } and follow only its step called "Add the shortcut"
1. Open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" } in Safari, run the new shortcut and tap **Check**. Read what the form says before you start a build

If you use the same *Apple* Account on an iPad or another iPhone, the old shortcut is deleted there too.

### Connect *GitHub*

After you tap **Connect GitHub**, you go through a few pages at *GitHub*:

1. Tap **Authorize**
1. If you see a list of accounts, tap the one that has your `Trio` fork
1. Choose **Only select repositories**. Tap **Select repositories** and choose `Trio`
1. Tap **Install**

When you see "Xcode Cloud has been successfully connected", go back to the form with Safari's tabs button (two squares, at the bottom right). If you see a button with three dots there instead, tap it, then **All Tabs**. Do not use the back button. If the form is gone, run the shortcut again; *GitHub* stays connected.

If *Xcode* Cloud is already connected for another app, you see a settings page instead. Scroll down to **Repository access**, add `Trio`, keep what is already there, and tap **Save**.

### Check Before You Set Up

On App Store Connect, tap **Check** in the form. This changes nothing. When everything is ready, tap **Set up Xcode Cloud**.

If Check cannot look something up, tap **Check** again before you type a number yourself.

## Find the Build in *TestFlight*

When the build is done, it appears in the *TestFlight* app on your phone. Install it when you are ready.

!!! warning "Is the Build Not in *TestFlight*?"
    You probably have an old shortcut. Shortcuts downloaded before December 29, 2026 did not send builds to your *TestFlight* group.

    1. [Replace the old shortcut](#replace-an-old-shortcut)
    1. Run the new shortcut on App Store Connect and tap **Check**
    1. Tap **Send builds to my TestFlight group**. You only do this once

    This works for the builds you start from then on. To get a build you already made, [add it by hand](#add-a-build-by-hand).

### Add a Build by Hand

Do this for a build you made with an old shortcut, or if the form says it could not send builds to your group. That can happen if you have more than one group.

1. Open [App Store Connect / Apps](https://appstoreconnect.apple.com/apps){: target="_blank" } and select your *Trio* app
1. Select the **TestFlight** tab. When the build is done, it says Ready to Test, and its place under Groups is empty
1. In the list on the left, under **Internal Testing**, select your group
1. Next to **Builds**, click the plus button and add the new build

After a few minutes, the build is in the *TestFlight* app on your phone.

## Build Again

Build once a month, and when there is a new version:

1. In your fork at *GitHub*, choose the branch you build, tap **Sync fork**, then **Update branch**
1. In Safari, open App Store Connect, run the shortcut, tap **Check**, then **Start a build**
    * If the shortcut has changed since your last build, [replace the old shortcut](#replace-an-old-shortcut) first
1. Wait for the build to appear in the *TestFlight* app. If it does not, see [Find the Build in TestFlight](#find-the-build-in-testflight)
1. Install it, and set your next reminder

## If Something Goes Wrong

* **The form says your fork has no build script:** sync the branch you build, then run the shortcut again. If you chose `main`, the released version of *Trio* does not have the script yet
* **The build fails:** in App Store Connect, open your *Trio* app, then **Xcode Cloud**, and look at the step that failed. If a file in your `patches` folder does not fit this version of *Trio*, remove or replace it. Otherwise, [ask for help](browser-build-errors.md#where-to-get-help-with-browser-build){: target="_blank" } and include the message
* **You want to build with *GitHub* again:** in your fork, open **Actions**, then **4. Build Trio**, and choose **Enable workflow**
