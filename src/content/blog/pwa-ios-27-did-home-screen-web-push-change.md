---
title: PWA on iOS 27: Did Home Screen Web Push Change in 2026?
description: Apple's Safari 27.0 to 27.3 and iOS 27 release notes list no change to PWA push or install on iPhone. What they do list, and a real-iPhone test plan.
date: 2026-12-23
tags: PWA, iOS 27, web push, Safari 27, web apps, web development
---

As of December 2026, Apple's published release notes for Safari 27.0 to 27.3 and for iOS and iPadOS 27 do not list any change to web push, to the Add to Home Screen flow, or to the web app manifest. The push rules from iOS 16.4 still apply: web push works for Home Screen web apps, not for a normal Safari tab. We read the notes line by line for this post, but a release-notes page is a list of fixes, not a full spec, so the safe move is still to test on a real iPhone.

This post covers only iOS 27 and what came right before it. The basics of iPhone push, and what iOS 16.4, 18.4 and 26 changed, are in our post on [iPhone PWA push notifications](/blog/pwa-push-notifications-iphone-2026).

## Does iOS 27 change PWA push notifications?

We found nothing that does. In the Apple pages we read, no entry in Safari 27.0, 27.1, 27.2 or 27.3 mentions the Push API, web push, Declarative Web Push, or badging. The iOS and iPadOS 27 release notes have a Safari section with three fixes (a tab bar that might not appear, Safari Intelligence assets, and an iPad tab-organising tip), and none is about web apps. We also searched the iOS and iPadOS 27 and 27.3 notes for web app, web push, PWA and manifest, and found no match.

Two limits on that finding. It is an absence in Apple's notes, so it does not prove nothing changed behind the scenes. And the iOS 27 notes page we read still includes entries from the first beta, so it may not be a clean final list.

## What do the Safari 27 release notes list for web apps and service workers?

These are the entries closest to PWA work, read from Apple's own Safari release notes:

| Release | Date (Apple) | Closest entry |
|---|---|---|
| Safari 27.0 | 14 Sep 2026 | "Added support for the service worker static routing API." Also fixes: service worker registrations are now unregistered when the main script is missing, or when stored imported scripts cannot be retrieved, and a fix to URL parser use on the `Notification` object. |
| Safari 27.1 | 23 Oct 2026 | Nothing on web apps or push. New entries are the Device Posture and Viewport Segments APIs behind a feature flag, for foldable devices. |
| Safari 27.2 | 26 Oct 2026 | Nothing on web apps or push. |
| Safari 27.3 | 14 Dec 2026 | A "Web Apps" section with one fix: "Home Screen web apps showed an overly pronounced blur at the top of the screen." Also service worker fixes, including support for reading stream upload data from a fetch event request body. |

Safari 27.0 had no section called Web Apps at all. The only one in the 27 series is in 27.3, and it is a visual fix. If you run a PWA, the two items worth a regression test are the service worker registration fixes and the `Notification` fix, because both touch code your push flow uses. We did not test them, and Apple's notes do not explain how they affect real apps.

## Does Add to Home Screen work differently on iOS 27?

The last documented change to install is older. Safari 26.0 (15 September 2025) lists "Added support for any website to become a web app on iOS or iPadOS", which is why a site added from Safari can now open as a web app even if it was not built as one. Our iPhone push post covers what that means for push.

We found no install entry in the 27 series. One developer complained on the Apple Developer Forums in September 2025 that adding a PWA to the Home Screen in iOS 26 takes "at least five taps" and asked whether Apple would improve PWA support. The thread had no replies when we read it, so that tap count is one person's claim, not something Apple confirmed.

## What still applies from Apple's web push documentation?

Apple's "Sending web push notifications in web apps and browsers" page (undated when we read it) still describes the same model, so these rules should be in your checklist:

- Web push works for Home Screen web apps on iOS 16.4 or later, and for webpages in Safari 16 on macOS 13 or later.
- Ask permission from a tap or click, and call the subscribe method immediately inside that gesture handler.
- Safari does not support invisible push. Show a notification as soon as the service worker receives a push, or Safari revokes the site's permission.
- Badge counts use `navigator.setAppBadge` and `navigator.clearAppBadge`, and users control badging in Notification settings.
- If your network blocks outbound hosts, allow `https://*.push.apple.com`.
- You do not need to join the Apple Developer Program to send web push.

Declarative Web Push arrived in Safari 18.4 (31 March 2025, per Apple's release notes). We did not find it in the Safari 27 notes. Do not read that as removal. A feature added in an earlier release would not be listed again.

## How to test your PWA on iOS 27

Use this when your PWA push worked on iOS 26 and you want to know whether updating to iOS 27 changed anything.

1. Note the exact iOS version on the test iPhone (Settings, General, About), for example 27.3.
2. Remove any old Home Screen icon for the site, then add it again from Safari.
3. Open the site from the icon, tap your subscribe button, and accept the prompt.
4. Close the app and send a test push from your server. Check that it arrives and shows at once.
5. Re-register the service worker after a site update and send another push, because Safari 27.0 changed how failed service worker registrations are cleaned up.
6. Check badge counts and the notification tap target.
7. Compare against a phone still on iOS 26, if you have one.

Write down what you see for each version. That log is the first-hand evidence that Apple's notes cannot give you.

## What we could not confirm

Only Apple's developer site was reachable from our session. The WebKit blog's Safari 27 write-up, MDN, caniuse, Apple's consumer support pages and third-party PWA guides did not open, so nothing here relies on them. We did not test any iPhone ourselves, and we found no Nepal-specific data on iPhone or PWA use. If you see a push failure that these notes do not explain, treat it as a bug to report to Apple, not as a documented change.

## Where Saga fits

If a client wants an installable web app that can send notifications on iPhone, the scope should include a real-device test on the current iOS version, not only a desktop check. Saga's [web development service](/services/web-development) covers custom web applications and websites, and you can [contact us](/contact) to talk through push and testing.

## Sources

- [Safari 27 Release Notes](https://developer.apple.com/documentation/safari-release-notes/safari-27-release-notes), Apple
- [Safari 27.1 Release Notes](https://developer.apple.com/documentation/safari-release-notes/safari-27_1-release-notes), Apple
- [Safari 27.2 Release Notes](https://developer.apple.com/documentation/safari-release-notes/safari-27_2-release-notes), Apple
- [Safari 27.3 Release Notes](https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes), Apple
- [Safari 26 Release Notes](https://developer.apple.com/documentation/safari-release-notes/safari-26-release-notes), Apple
- [Safari 18.4 Release Notes](https://developer.apple.com/documentation/safari-release-notes/safari-18_4-release-notes), Apple
- [iOS & iPadOS 27 Release Notes](https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-27-release-notes), Apple
- [Sending web push notifications in web apps and browsers](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers), Apple
- [Is Apple aiming to improve PWA support in iOS?](https://developer.apple.com/forums/thread/801602), Apple Developer Forums, September 2025
