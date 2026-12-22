---
title: App Replacement on iOS 27 vs App Transfer: Which to Use?
description: Apple's App Replacement moves users to a new app on the same developer account. App Transfer moves one app to another account. Here is how they differ.
date: 2026-12-22
tags: App Replacement, App Transfer, iOS 27, App Store Connect, Apple Developer, app development
---

Use **App Replacement** when you are moving existing users from one of your apps to a new app, and both apps sit in the same Apple Developer Program account. Use **App Transfer** when the same app has to move to a different account, for example when a client takes over an app that an agency published. Apple announced App Replacement on 14 December 2026, and the two features solve different problems.

This post compares what Apple's own pages say about each. Where Apple's pages are silent, we say so.

## What is App Replacement on iOS 27?

Apple describes it as a way to "move your existing users to a new replacement app with the same purpose and functionality" ([Apple Developer News, 14 December 2026](https://developer.apple.com/news/migrate-users-with-app-replacement)). Apple's description of the user's side:

1. The person opens the replacement app for the first time.
2. The app asks whether they want to transfer their data and settings from the original app.
3. If they agree, the replacement app inherits their settings and takes the place of the original app's icon on the Home Screen.
4. When migration finishes, the system removes the original app automatically.

Apple's entitlement documentation adds that the offer is a first-run activity that "runs only once", and that the person has to agree to the replacement ([Apple Developer Documentation: App Replacement](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.superseded-application-identifiers)).

## What do you need to use it?

According to Apple's announcement and documentation:

- Both apps belong to the same Apple Developer Program account.
- Both apps have "substantively the same primary purpose and functionality".
- The replacement app carries the App Replacement entitlement, which lists the identifiers of the original apps in priority order. On first launch the system goes down that list and offers a replacement for the first one it finds installed on the device.
- You request access first, through Apple's App Replacement Request form.
- Apple says to test the full replacement and migration flow in TestFlight before you submit for release.

In Xcode, the documentation says to add the "App Replacement" capability under Signing & Capabilities, then list past app identifiers in the entitlement. The underlying key is `com.apple.developer.superseded-application-identifiers`.

## Which iOS version does it need?

Apple's announcement says it starts with iOS 27.2 and iPadOS 27.2. Apple's documentation page lists the entitlement as introduced in 27.1, so the two Apple pages do not match. Plan around 27.2 as the safe minimum and check the live documentation before you commit. As of December 2026, Apple's releases page shows iOS 27.2 shipped on 26 October 2026 and iOS 27.3 on 14 December 2026 ([Apple Developer: Releases](https://developer.apple.com/news/releases/)).

We did not find anything on Apple's pages that says what happens on devices running an earlier iOS version. It is reasonable to expect that those users get no replacement offer, but that is our reading, not Apple's statement. Keep the original app available until you know how many of your users have updated.

## How is App Transfer different?

App Transfer moves one app, with its App Store record, from one App Store Connect account to another. Apple's overview says that during and after the transfer the app "retains its reviews and ratings, and users continue to receive updates", and that it keeps its bundle ID, which can't be changed once a build has been uploaded ([App Store Connect Help: Overview of app transfer](https://developer.apple.com/help/app-store-connect/transfer-an-app/overview-of-app-transfer/)).

| | App Replacement | App Transfer |
|---|---|---|
| What moves | Users, with their data and settings, from one app to another | One app, from one account to another |
| Accounts | Same Apple Developer Program account | Different accounts (source and receiving) |
| Bundle ID | Two apps, so two identifiers (the entitlement lists the originals) | The app keeps its bundle ID |
| Reviews and ratings | Not mentioned on Apple's pages | Kept, per Apple |
| Who decides | Each user agrees on first launch | The Account Holders at both ends |

The "Reviews and ratings" row for App Replacement is blank in Apple's text, so check that point with Apple's request form or support before you promise it to a client.

## Which one fits a Nepal agency-and-client setup?

The common handover problem is an app that an agency or freelancer published under their own developer account, which the client now wants under the client's own account. App Replacement does not cover that, because Apple requires both apps to be in the same account. App Transfer is the route Apple describes for moving an app to another account or organization.

If you are still setting up the client's own account, our post on [what to check when enrolling in the Apple Developer Program from Nepal](/blog/apple-developer-account-nepal) covers Apple's enrollment rules. We only cover what Apple's pages say, and Apple does not state whether Nepal is supported for enrollment.

App Replacement fits cases where the same company is rebuilding or splitting an app: a rewrite with a new bundle ID, or a merge of older apps into one. That is our reading of Apple's requirements, not an example Apple gives.

## What if you use both?

Apple's transfer page has a note for this. If your app uses the App Replacement entitlement, remove the entitlement and release an update to the App Store before you start a transfer. It also says to turn off TestFlight beta testing for the app before initiating a transfer ([App Store Connect Help: Overview of app transfer](https://developer.apple.com/help/app-store-connect/transfer-an-app/overview-of-app-transfer/)). If you test replacement builds in TestFlight, which Apple recommends, plan for that clean-up. Our post on [what to check when a TestFlight build is stuck in Waiting for Review](/blog/testflight-stuck-waiting-for-review-what-to-check) covers the TestFlight side.

## What we could not verify

- **The request form.** Apple's announcement links to an App Replacement Request, but the page sits behind Apple's developer sign-in, so we could not read its eligibility rules or review process.
- **Data and purchases.** Apple's pages say data and settings are inherited. They do not say how the data moves, nor what happens to subscriptions, in-app purchases, reviews or ratings. Read Apple's documentation yourself before relying on any of these.
- **Availability by country.** Apple's pages do not list any country restrictions, and we did not find a statement about Nepal either way.

If you are planning an app handover or a relaunch and want a second pair of eyes on the website and store-page side, [contact us](/contact).

## Sources

- [Apple Developer News: Migrate your current users to a new app with App Replacement (14 December 2026)](https://developer.apple.com/news/migrate-users-with-app-replacement)
- [Apple Developer Documentation: App Replacement entitlement](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.superseded-application-identifiers)
- [App Store Connect Help: Overview of app transfer](https://developer.apple.com/help/app-store-connect/transfer-an-app/overview-of-app-transfer/)
- [Apple Developer: Releases](https://developer.apple.com/news/releases/)
