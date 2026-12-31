---
title: Declared Age Range API: Do Nepal Apps Need It? 2026
description: Apple's Declared Age Range API works worldwide but is only required in listed regions. Nepal isn't listed. What to check on iOS and Android.
date: 2026-12-31
tags: Declared Age Range, age assurance, App Store, Google Play, iOS development, Android development, Nepal
---

**Short answer:** as of 31 December 2026, none of the Apple or Google pages we read lists Nepal among the places where an app must check users' ages. Apple does say its Declared Age Range API is "available worldwide", so a Nepali app can use it, but Apple ties the obligation to specific regions. The catch is that your app is not limited to Nepali users. If it is on a global storefront, someone in a regulated region can install it, and Apple decides at runtime whether that person's location triggers age checks.

This post is for Nepali developers and agencies who ship iOS or Android apps for clients. It sets out what Apple's and Google's own pages say, where they are unclear and what a cheap safe setup looks like. It is not legal advice, and we did not check Nepali law.

## What is Apple's Declared Age Range API?

Apple's [Declared Age Range documentation](https://developer.apple.com/documentation/declaredagerange) describes it as a way to ask people to share their age range with your app, without asking for an exact birthdate. You choose age gates, such as 13, 16 or 18, and the system returns the range the person falls into. To use it you add the `com.apple.developer.declared-age-range` entitlement by enabling the Declared Age Range capability in Xcode.

Apple's own warning on that page matters: the data is declared by a person or their parent, "may be confirmed" by a method such as a credit card or government ID, and you are "solely responsible for ensuring compliance" with laws that apply to your app.

## Is the Declared Age Range API required in Nepal?

Apple's [age assurance Q&A](https://developer.apple.com/support/age-assurance/) lists the regions with live or planned rules, and Nepal is not in it. As of December 2026 the page lists:

- **Brazil:** age categories are shared when the user, or a parent, agrees.
- **Texas:** automatic for Apple Accounts created on or after 4 June 2026.
- **California:** parent or guardian confirmation for new under-18 accounts from 1 January 2027.
- **Alabama:** the law takes effect 1 January 2027, but Apple says it is "pausing rollout" while rule-making is pending.
- **Utah and Louisiana:** shown as "Coming soon" on that page.
- **Indonesia and UAE:** Apple says new requirements "will soon apply", with no dates.

The same page says "In those regions, you must check the age of the people using your app", and that developers are responsible for their own age restrictions. Nothing there makes the API mandatory elsewhere. Apple also says that, outside those regions, an age range is provided only for people who choose to share it, and that apps can ask for it before compliance is required.

One inconsistency to know about: Apple's [February 2026 news post](https://developer.apple.com/news?id=f5zj08ey) says Utah and Louisiana age categories apply to new accounts from 6 May and 1 July 2026, while the Q&A page, as we read it, still shows both as "Coming soon". Treat the dates for those two states as unresolved and check Apple's page before you rely on them.

## If your app is Nepal-only, can you ignore it?

Probably not entirely, for one reason. Apple's [documentation](https://developer.apple.com/documentation/declaredagerange/requesting-people-share-their-age-range-with-your-app) says `isEligibleForAgeFeatures` tells you whether laws "may apply to your app based on the person's location and account settings". The check is about the person, not about where your company is or where you meant to sell. Apple's Q&A adds that `requiredRegulatoryFeatures` (iOS 26.4 and later) means "your app doesn't need to maintain its own list of regions".

So a Kathmandu agency's app on the worldwide App Store can meet a user in a regulated place without you planning for it. A low-effort approach, which is our suggestion and not an Apple instruction:

1. Add the capability and call `isEligibleForAgeFeatures` when the app starts or when a sensitive feature is opened.
2. If it returns `false`, do nothing extra.
3. If it returns `true`, request the age range and handle the response before showing age-restricted features.
4. Decide in advance what the app does when the person declines to share or the call fails.

For apps rated 18+, Apple's February news post says that since 24 February 2026 Apple blocks users in Australia, Brazil and Singapore from downloading 18+ apps unless confirmed as adults, and that developers may still have separate duties. The Q&A also says an 18+ rating does not remove the need to check age where required.

If your app handles a children's audience, dating, gambling-like features or user-generated content, your own legal obligations and your age rating answers matter most, and Apple's pages do not tell you what those are. Our post on the [App Store Connect age rating deadline of 12 January 2027](/blog/app-store-connect-age-rating-january-2027-deadline) covers the questionnaire side.

## What about Android and Google Play?

Google has two separate APIs, and its [Android Age Signals overview](https://developer.android.com/identity/age-signals) says which to use:

| How you distribute | API to use |
|---|---|
| Only on Google Play | Play Age Signals API |
| Only outside Google Play | Android Age Signals API |
| Both | Both |

Google's [coverage page](https://developer.android.com/identity/age-signals/coverage) lists Brazil and California, "Starting January 2027", for the Android Age Signals API. For users outside supported regions, `getAgeRange` throws `GetAgeRangeUnavailableException`, which your code must handle without crashing.

Google's [regional protections page](https://developer.android.com/distribute/age-appropriate-experiences/regional-protections) says the Play Age Signals API is available globally for users who choose to share their age range. It becomes mandatory in Brazil and California from January 2027, and Texas is also listed. Play also restricts users identified as minors from downloading 18+ rated apps in Australia, the EEA, Indonesia, Singapore, Switzerland and the UK. Nepal is not listed there either. Google's overview calls the API a signal, "not a standalone compliance solution".

Our guides to [Google Play developer accounts in Nepal](/blog/google-play-developer-account-nepal) and [Apple Developer accounts in Nepal](/blog/apple-developer-account-nepal) cover account setup if you have not published yet.

## What we could not verify

- **Nepali law.** We did not look for Nepali rules on children's data or age checks. Ask a lawyer.
- **Runtime behaviour.** Search results showed Apple Developer Forums threads from developers who say `isEligibleForAgeFeatures` returned `false` in Texas and Brazil in testing. We did not open them, so we cannot say whether this is a bug or user error.
- **Apple's Utah and Louisiana dates.** The two Apple pages disagree, as described above.
- **Apple's support page for Apple Account rules by region.** It did not open in our session, so we rely on the Q&A table.

## Sources

- [Apple Developer: Age assurance frameworks Q&A](https://developer.apple.com/support/age-assurance/)
- [Apple Developer News: Age requirements for apps distributed in Brazil, Australia, Singapore, Utah, and Louisiana (24 February 2026)](https://developer.apple.com/news?id=f5zj08ey)
- [Apple Developer Documentation: Declared Age Range](https://developer.apple.com/documentation/declaredagerange)
- [Apple Developer Documentation: Requesting people's age range information in your app](https://developer.apple.com/documentation/declaredagerange/requesting-people-share-their-age-range-with-your-app)
- [Android Developers: Android Age Signals API](https://developer.android.com/identity/age-signals)
- [Android Developers: Understand regional coverage](https://developer.android.com/identity/age-signals/coverage)
- [Android Developers: Regional age-related protections on Play](https://developer.android.com/distribute/age-appropriate-experiences/regional-protections)
