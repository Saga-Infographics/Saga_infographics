---
title: App Store Connect Age Rating: Answer by 12 Jan 2027
description: Apple wants two new age-rating answers, Shared Location and Dating and Relationships, for every app by 12 Jan 2027. What they mean and what's unclear.
date: 2026-12-25
tags: App Store Connect, age rating, Apple Developer, iOS development, app development, Nepal
---

Open App Store Connect and answer two new age-rating questions for every app you publish, **Shared Location** and **Dating and Relationships**, before **12 January 2027**. Apple's announcement says the questions appear from 16 November 2026 and that you must "complete these declarations for all apps" by that date. As of 25 December 2026 that is about 18 days away. Apple's post does not say what happens to an app that misses it.

This post covers what the two questions mean, the steps and roles in App Store Connect, and what Apple's pages leave open. It is written for developers and agencies in Nepal who publish apps for clients, though Apple's pages do not mention Nepal at all.

## What is the 12 January 2027 App Store Connect age-rating deadline?

Apple Developer News, dated 2 November 2026, says that starting 16 November 2026 App Store Connect includes new content descriptors "to help ensure your app's age ratings accurately reflect its features and comply with local regulations" ([Apple Developer News: Upcoming: New age rating content descriptors in App Store Connect](https://developer.apple.com/news/?id=yxkh08us)). The post gives three instructions:

- Answer both new declarations whenever you submit an app update or change your age rating questionnaire.
- Complete the declarations for all apps by 12 January 2027.
- Expect different results in Brazil (covered below).

We found no 12 January 2027 entry on Apple's Upcoming Requirements page, which was still showing the January 2026 age-rating item as its newest age-rating entry when we read it. So the 2 November news post is the only Apple page we found that states the date.

## What are the two new questions?

Apple's age-rating reference defines them like this ([App Store Connect Help: Age ratings values and definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions)):

| Descriptor | Apple's definition | Effect on rating (per Apple) |
|---|---|---|
| **Shared Location** | "Sharing of real-world location with another person or group." May include a current or ongoing location, live or background sharing, and precise or approximate location. | May not change the minimum age rating in some regions. In Brazil it requires A16. |
| **Dating and Relationships** | "Features that enable dating or relationship connections between real people and/or a virtual companion that engages a user in sexual or romantic content." May include profiles, matching or introductions, and a persistent character, avatar or companion that engages in sexual or romantic exchanges, scripted or generated. | Minimum rating of **18+**. In Brazil it requires A18. |

The reference page also lists Shared Location under "Capabilities", and its 4+ row says an app at that level may still include Shared Location. Dating and Relationships appears in the 18+ row.

## Does this apply to apps made in Nepal?

Apple's announcement says "all apps" and names no exemption by developer country. It does not mention Nepal, and neither does the age-rating reference. So the safe reading is that a Nepal-based account holder with an app on the App Store has to answer. That is our reading of "all apps", not a line that names Nepal.

Which of your apps might say yes is a judgement call, because Apple lists examples under "may include" rather than a closed list. Based on Apple's wording, these are cases to think about:

- **Shared Location:** an app where one user's real-world location is shown to another person or group, such as a delivery tracker that shows a rider's position to a customer, or a family or friend locator. Apple's text says "live or background sharing" and "precise or approximate" both count. Whether your own feature fits is for you to decide.
- **Dating and Relationships:** an app with profiles, matching or introductions meant to connect people for dating or relationships. A matchmaking or matrimonial feature may fit that description, but Apple does not name such apps, so that is our reading and not Apple's.

If you are unsure, read Apple's definitions in full and, for a client's app, ask the client. We did not find Apple guidance on borderline cases.

## How do you answer them in App Store Connect?

Apple's help page for age ratings gives these steps ([App Store Connect Help: Set an app age rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating)):

1. In Apps, select your app, then under General click **App Information**.
2. Below Age Ratings, click **Set Up Age Ratings** (or **Edit** if you already have answers).
3. Select the in-app controls and capabilities your app includes, then click **Next**.
4. Answer the questions in each section, choosing a frequency for each content description, then click **Next**.
5. Under Age Categories and Override, choose **Not Applicable** unless you want to override to a higher rating or list the app in the Kids category.
6. Optionally add an Age Suitability URL, then click **Save**.

The required role is Account Holder, Admin, App Manager or Marketing. If your agency published an app for a client and the client holds the Account Holder role, check who can actually reach this screen. If the app was published under your agency's account and you later need it moved, see our post on [App Replacement vs App Transfer](/blog/app-replacement-ios-27-vs-app-transfer).

## What happens if you miss the date?

Apple's post for this round does not say. The closest precedent is Apple's January 2026 requirement: Apple asked developers to "provide responses to the updated age rating questions for each of your apps by January 31, 2026, to avoid an interruption when submitting your app updates in App Store Connect" ([Apple Developer: Upcoming Requirements](https://developer.apple.com/support/upcoming-requirements/requirement-20260131a)). That page does not spell out the interruption either.

Our inference, which Apple has not confirmed for 2027, is that missing the date could interrupt update submissions again. Do not rely on it either way. The practical step is to answer now, because the 2 November post says you must answer whenever you submit an update anyway.

## How is this different from Apple's age assurance news?

On 23 December 2026 Apple published a separate notice, "Age assurance frameworks and updates", which links to a support page on age assurance ([Apple Developer News, 23 December 2026](https://developer.apple.com/news/age-assurance-frameworks-and-updates)). That page is about laws that require apps to check or receive users' ages, not about the age-rating questionnaire. As of the version we read, it lists Texas, California, Brazil, Alabama, Utah, Louisiana, Indonesia and the UAE, and does not list Nepal ([Apple Developer: Age assurance frameworks and updates](https://developer.apple.com/support/age-assurance/)). It also says Apple's Declared Age Range API "is available worldwide" and that outside regions with legal requirements, age ranges are shared only when people choose to share them.

So there are two separate tasks: the rating questions, which apply to all apps by 12 January 2027, and the age-assurance API, which matters if your app is available in a region with a legal requirement. Apple's age assurance page also says developers are responsible for their own age restrictions and to consult legal counsel; we are not lawyers and do not give legal advice.

## What about Brazil?

Apple's post says Brazilian rules require an A16 rating for Shared Location and an A18 rating for Dating and Relationships. If your app qualifies for a lower rating, for example location sharing designed for parents and children, you can request an official rating from Brazil's Ministry of Justice and Public Security (MJSP), and once verified the official rating shows on the App Store in Brazil. The age-rating reference adds that Brazil uses a different set of pictograms and descriptors for self-rated apps than for ratings the Ministry issues.

## What about Google Play?

The 12 January 2027 date is from Apple. We did not find a matching Google Play deadline. Google's Play Age Signals API overview describes an API, currently in beta, for age-related signals and says developers are responsible for compliance in regulated regions ([Android Developers: Play Age Signals API](https://developer.android.com/google/play/age-signals/overview)). We could not open Google's Play Console help pages from our environment, so we have not checked Play's content-rating questionnaire. If you ship on both stores, check the Play Console yourself.

## What we could not verify

- **The consequence of missing 12 January 2027.** Apple's pages do not state it.
- **Whether any Nepal-based app type is treated differently.** Apple's pages never mention Nepal.
- **Third-party coverage.** Several tech sites reported the change, but we only saw their headlines in search results and did not read them, so we rely on Apple's own pages.
- **Parts of the age-rating reference.** The page is long and we read most of it, but not the Korea and Vietnam sections or the end of the Brazil section.
- **Whether the questions are already live in your account.** Apple says the descriptors appear from 16 November 2026. We cannot log in to an account, so the screen layout is taken from Apple's help text.

If you want a second pair of eyes on an app's store listing or the website that supports it, [contact us](/contact). Our post on [Apple Developer account enrolment from Nepal](/blog/apple-developer-account-nepal) covers the account side if you are still setting one up.

## Sources

- [Apple Developer News: Upcoming: New age rating content descriptors in App Store Connect (2 November 2026)](https://developer.apple.com/news/?id=yxkh08us)
- [App Store Connect Help: Age ratings values and definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions)
- [App Store Connect Help: Set an app age rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating)
- [Apple Developer: Upcoming Requirements, Age Rating Updates (January 2026)](https://developer.apple.com/support/upcoming-requirements/requirement-20260131a)
- [Apple Developer News: Age assurance frameworks and updates (23 December 2026)](https://developer.apple.com/news/age-assurance-frameworks-and-updates)
- [Apple Developer: Age assurance frameworks and updates](https://developer.apple.com/support/age-assurance/)
- [Android Developers: Play Age Signals API (beta)](https://developer.android.com/google/play/age-signals/overview)
