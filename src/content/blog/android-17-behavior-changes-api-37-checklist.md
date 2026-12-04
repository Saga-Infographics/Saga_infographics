---
title: Android 17 Behavior Changes: What to Check Before API 37
description: Android 17 was released on 16 June 2026. Some changes hit every app; others apply only at API 37. Sort them, then test before you change targetSdk.
date: 2026-12-04
tags: Android 17, Android development, targetSdk, app development, Google Play, developer testing
---

Android 17 (API level 37) was released on 16 June 2026. Google's [launch post](https://developer.android.com/blog/posts/android-17-is-here) says it is available on most supported Pixel devices, with other devices to follow in the coming months. Its behavior changes fall into two groups. Some apply to every app running on Android 17, whatever its target. Others apply only to apps that set `targetSdkVersion` to 37 or higher. The second group is the one you control, because changing the target switches those changes on. As of December 2026, the safe order is to read both lists, test on Android 17, and only then raise the target.

Google's lists say they cover "some of the more important changes", so treat them as a starting point, not a full audit.

## Step 1: Check where your app stands

Look up `targetSdk` in your module-level Gradle file, or `android:targetSdkVersion` in the manifest. Then check it against Google Play's rule. [Google's target SDK page](https://developer.android.com/google/play/requirements/target-sdk) says new apps and app updates must target Android 16 (API 36) or higher from August 31, 2026. That date has passed, so any app you submit now should already be on 36 or higher. The same page lists lower thresholds for Wear OS, Android Automotive, Android TV and Android XR. I did not find a Play deadline for API 37 on the pages I checked, so moving from 36 to 37 is your decision, not a store requirement.

## Step 2: Changes that hit every app on Android 17

These apply whatever your target is. The most likely to matter for a typical app are below.

| Change | What it means |
|---|---|
| App memory limits | Limits are based on total device RAM. Processes over the limit can be terminated. The `ApplicationExitInfo` description then contains `MemoryLimiter:AnonSwap`. |
| Background audio | Playback and volume calls made outside a valid lifecycle fail silently. Audio focus requests return `AUDIOFOCUS_REQUEST_FAILED`. |
| Keyboard after rotation | If your app does not handle the configuration change, the keyboard is not restored. Set `stateAlwaysVisible` or request the keyboard yourself. |
| Cross-profile loopback | Blocked by default. Traffic inside the same profile is not affected. |
| SMS OTP (WebOTP format) | For apps that are not the intended domain, these messages are held for three hours. Move to SMS Retriever or SMS User Consent. |

The [all-apps behavior list](https://developer.android.com/about/versions/17/behavior-changes-all) also covers Bluetooth re-pairing, where `ACTION_KEY_MISSING` now fires only if a re-pairing attempt fails, and a touchpad change: during pointer capture, touchpads send relative events by default.

## Step 3: Changes that apply only at API 37

These are the changes that will break code only once you raise the target. The [API 37 behavior list](https://developer.android.com/about/versions/17/behavior-changes-17) gives the full set.

| Change | What breaks |
|---|---|
| `static final` fields | Changing one by reflection throws `IllegalAccessException`. Changing one through JNI, for example `SetStaticLongField()`, crashes the app. |
| Lock-free `MessageQueue` | Code that reflects on private `MessageQueue` fields can break. `mMessages` is kept but is always null. |
| Widget memory cap | Widget bitmap updates above the ceiling throw `IllegalArgumentException`. The ceiling is 6 × width × height bytes. Targets 36 and lower only log a warning. |
| Large-screen orientation | On screens 600 dp wide or more, the opt-out for orientation, resizability and aspect ratio is gone. Games, by app category, stay exempt. |
| Local network | Apps need the `ACCESS_LOCAL_NETWORK` runtime permission, or they must use system-mediated device pickers, to reach LAN devices. |
| Certificate transparency | Enabled by default. On Android 16 apps had to opt in. |
| Native libraries | Libraries loaded with `System.load()` must be read-only, or the system throws `UnsatisfiedLinkError`. |
| Keystore keys | Non-system apps targeting 37 are capped at 50,000 keys. Other apps keep the 200,000 limit. |

The standard SMS OTP delay, Contacts Provider rules, RFCOMM socket reads, Encrypted Client Hello and password hiding on physical keyboards also apply at 37. Check the list if your app uses those APIs.

## Step 4: Test the message queue change without raising the target

The `MessageQueue` change is the one Google documents with a test switch. For a debuggable build, you can enable the new implementation on a current target with `am compat enable USE_NEW_MESSAGEQUEUE <your-package-name>`, and disable it with `am compat disable`. Google's page writes the command as `adb am compat`, but on a normal device shell you run it as `adb shell am compat …`. You can also toggle the change in Developer Options under App Compatibility Changes.

If your UI tests use Espresso, Google says to update to Espresso 3.7.0 or newer. For Robolectric, use 4.17 or newer, and move from `@LooperMode(LEGACY)` to `PAUSED`. Run these tests on an Android 17 device or emulator as well. A passing test on an older system image does not show the Android 17 behavior.

## A heads-up for next year

Google's all-apps list says that starting in Android 18, the system will stop automatically granting read and write URI permissions for `ACTION_SEND`, `ACTION_SEND_MULTIPLE` and `ACTION_IMAGE_CAPTURE` intents. Apps should set those grant flags explicitly now. StrictMode's `detectImplicitUriPermissionGrant()` can flag the places that rely on the automatic grant.

## What the sources do not show

I did not find independent reports of Android 17 crashes after a target change, and the search returned almost nothing beyond Google's own pages. So the lists above are Google's descriptions, not results from real apps. Confirm each item against your own code and your dependencies, because a third-party SDK can trigger a change your code never touches.

If your team is planning a targetSdk change and wants a second pass over the lists against its code, you can [contact Saga](/contact). We build web and app projects, and we can talk through what your app would need to check.
