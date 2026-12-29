---
title: Apple Group Purchases: How Seat Subscriptions Work
description: Apple Group Purchases let one buyer pay for many seats of your subscription. Setup, 5 price bands, Xcode 27.3 and what Apple has not said yet.
date: 2026-12-29
tags: App Store Connect, subscriptions, StoreKit 2, Group Purchases, Apple Developer, app development
---

Apple Group Purchases let one person buy several seats of your auto-renewable subscription with a single In-App Purchase, then invite other people to use them. Apple announced it on 14 December 2026. The App Store Connect setting behind it, multiseat purchases, is on by default unless you changed it earlier, but your app only sells seats if you add the new StoreKit 2 multiseat code with Xcode 27.3 or later.

This post puts the three Apple pages we could read side by side: the developer news post, the App Store Connect help page and the WWDC26 session. It also lists what those pages leave open. As of December 2026, that list is not short.

## What are Apple Group Purchases?

Apple's [news post](https://developer.apple.com/news/scale-subscriptions-with-group-purchases) says subscribers can now "buy multiple seats of your auto-renewable subscription with a single Apple In-App Purchase, then invite others to join". Apple runs the invitation flow. The person who bought the seats can invite people and reassign seats. Each member joins with their own Apple Account and gets their own individual experience.

Apple names the use cases as teams, groups of collaborators and employees at a small business. A freelancer, a small agency or a classroom can then pay once instead of each person subscribing alone.

Apple's WWDC26 session, [Offer subscriptions to groups and organizations](https://developer.apple.com/videos/play/wwdc2026/391/), describes two routes:

- **Group Purchases:** one subscriber buys seats and invites others from inside your app.
- **Volume Purchasing:** an organization buys through Apple Business or Apple School Manager and assigns seats through its device management service.

## How do you turn on multiseat purchases in App Store Connect?

Apple's help page on [purchase options for auto-renewable subscriptions](https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-purchase-options-for-auto-renewable-subscriptions) gives the steps:

1. In **Apps**, select your app.
2. Under **Monetization**, click **Subscriptions**, then click the subscription.
3. In **Purchase Options**, click **Edit**.
4. Answer "Can a customer purchase multiple seats for this subscription?" with yes or no, and choose where the subscription can be bought: the App Store, Apple Business, Apple School Manager.
5. Click **Save**.

Apple says the roles that can do this are Account Holder, Admin and App Manager.

Three details from that page are easy to miss:

- **The default depends on your setup.** Existing subscriptions are opted out by default if the app does not use StoreKit 2 or has Family Sharing turned on. The WWDC session says the same about Family Sharing and adds that the setting is on by default for most other new and existing subscriptions.
- **Some choices cannot be undone.** Once App Store availability is approved, it cannot be removed. Family Sharing, once turned on, cannot be turned off.
- **Turning multiseat off has side effects.** New customers can only buy one seat, and the subscription is removed from Apple Business and Apple School Manager, which support multiseat only. Existing subscriptions keep renewing until the group purchaser cancels. Nobody can add seats, but the purchaser can remove them.

## How does seat pricing work?

The news post says you can "set a single per-seat price, or offer up to five volume discount tiers that reward growing groups with lower seat prices".

The WWDC session shows an example with three bands on a $19.99 per month subscription:

| Seats | Price per seat per month |
|---|---|
| 1 to 20 | $19.99 |
| 21 to 40 | $13.99 |
| 41 and up | $10.99 |

The speaker says a 50-seat purchase averages about 20% below the base price. By our arithmetic, 20 seats at $19.99, 20 at $13.99 and 10 at $10.99 come to $789.50, or $15.79 a seat, which is about 21% lower. The session does not say whether the bands apply to group purchases, volume purchasing or both. The example is Apple's illustration, not a recommended price.

Apple's pages we read do not say how the bands are charged when the group changes size mid-term, or how seat prices appear on storefronts outside the US.

## What do developers have to build?

Turning on the setting in App Store Connect does not put a seat picker in your app. The news post says that to "show group pricing and sell seats for your subscription in your app", you adopt the multiseat APIs in StoreKit 2 with Xcode 27.3 or later.

The WWDC session describes the flow like this:

1. The customer buys seats through your app's StoreKit 2 purchase flow, passing the number of seats they want.
2. An invitation link is generated for the buyer to share.
3. When someone accepts, they automatically get a seat.
4. By default, Apple's included seat management system handles the links, tracks who accepted and manages the seat life cycle, including cancellations.
5. If you already have your own invitation system, new App Store Server API endpoints let you build a custom invitation flow.

For volume purchases the session says the App Store assigns a transaction for each member and you grant access. It also mentions App Store Server API endpoints for looking up the groups a customer belongs to and the members of a group, without naming them.

Apple also has developer documentation pages on supporting multiseat purchases and on the multiseat subscription life cycle. Both are linked from the news post. They did not render in the tool we used, so we have not summarised them here. Read them before you write code.

## What does Family Sharing change?

Apple's help page says that when Family Sharing and multiseat are both on, only the group purchaser's access includes Family Sharing. All other seats are for individual use only. Because Family Sharing cannot be switched off once it is on, think about this before you enable it on a subscription you also want to sell by seat.

## What has Apple not said yet?

The three pages leave these questions open:

- **A seat limit.** The WWDC session says it does not state one. We did not find one on the help page either.
- **What happens to members when the purchaser cancels.** The session says Apple's seat management handles cancellations but does not explain what members see. The help page only says that, after you turn multiseat off, existing subscriptions keep renewing until the group purchaser cancels. Check the life-cycle documentation before you promise anything to customers.
- **Minimum OS versions.** The news post names Xcode 27.3 and StoreKit 2 only. The session says StoreKit 2 is required and gives no OS versions.
- **Regional availability.** None of the three pages names a country or region, and none says Nepal is included or excluded.
- **Refunds, taxes and proceeds for seat purchases.** We did not read any detail on these.

Do not read the silence as a yes. If a client in Nepal asks whether seats can be sold to their customers, test it with a real build on TestFlight and confirm in App Store Connect before you put a date on a launch.

## Does this matter for apps made in Nepal?

It matters if your app, or a client's, sells a subscription to teams. Examples are an editing tool, a booking system for a small office or a classroom app. Apple describes a group purchase as a single In-App Purchase, so we expect the money to arrive like other App Store proceeds. Apple's pages do not say this directly, so treat it as our reading, not a fact.

If it does, the same Nepal rules apply to your payouts as to any other sale. Our post on [App Store payments in Nepal](/blog/app-store-payments-nepal-5-percent-tax-40-usd-minimum) lists Apple's lines on the 5% advance income tax, the 40 USD payment threshold and VAT. If you are still setting up the account, start with [the Apple developer account in Nepal](/blog/apple-developer-account-nepal).

If you want a second pair of hands on adding StoreKit 2 subscriptions to a web or app project, you can [ask Saga about web and app development](/services/web-development). We have not built a Group Purchases flow yet, and this post is based on Apple's pages, not on our own tests.

## Sources

- [Apple Developer News, 14 December 2026: Scale your subscriptions with Group Purchases](https://developer.apple.com/news/scale-subscriptions-with-group-purchases)
- [App Store Connect Help: Manage purchase options for auto-renewable subscriptions](https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-purchase-options-for-auto-renewable-subscriptions)
- [WWDC26 session 391: Offer subscriptions to groups and organizations](https://developer.apple.com/videos/play/wwdc2026/391/)
