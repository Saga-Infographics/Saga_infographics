---
title: TestFlight Stuck in Waiting for Review: What to Check
description: Apple gives no review time for TestFlight external builds, and forum reports run from 32 hours to over two weeks. What Apple's docs say and what to check.
date: 2026-12-10
tags: TestFlight, iOS development, Apple Developer, beta testing, App Review, app development
---

An external TestFlight build sits in "Waiting for Review" because Apple checks the first build before outside testers can install it. Apple's help pages explain that check but give no review time. Developer forum threads from 2026 describe waits from about a day to more than two weeks, and none of the threads we read has an official explanation. Check the build's status and beta details first, then contact Apple Developer Support if nothing moves.

We checked Apple's help pages and a sample of Apple Developer Forums threads in December 2026. The forum posts are anecdotes. People post when they are stuck, so they overstate how often waits run long.

## What Apple's help pages say

Apple ties the review to external testing: "If you invite external testers, your beta build may require review." The [TestFlight overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/overview-of-testflight/) says the first build added to an external group is sent to App Review to be checked against the App Review Guidelines. Later builds for the same version may not need a full review, and testing can begin once a build is approved.

The same page sets two limits. A build can be tested for up to 90 days, after which it is unavailable to testers. You can invite up to 10,000 external testers. The page does not say how long a review takes, so treat any figure from a third-party guide as unverified.

## What the forum threads show

Searches of the Apple Developer Forums returned many 2026 threads about external builds stuck in review. The titles alone show the spread:

- [Stuck for 32+ hours](https://developer.apple.com/forums/thread/819916)
- [First external build, about 65 hours](https://developer.apple.com/forums/thread/838378)
- [Stuck for 6+ days](https://developer.apple.com/forums/thread/859817)
- [Stuck for over two weeks](https://developer.apple.com/forums/thread/826089). The author posted in May 2026. The only reply describes a wait of almost a month and gives no cause or fix.

Two other threads, [838104](https://developer.apple.com/forums/thread/838104) and [837057](https://developer.apple.com/forums/thread/837057), describe no reply to support requests. A forum is not a status page, so use these threads to set expectations, not to predict a date.

## What to check, in order

**1. Read the exact status.** Open the build in App Store Connect and note what it says. The threads discuss "Waiting for Review". If the build shows another status, or has been rejected, follow that message instead.

**2. Fill in the beta details.** Apple's [test information page](https://developer.apple.com/help/app-store-connect/test-a-beta-version/enter-test-information) says the Beta App Description is required. It also asks for a Feedback Email, which testers use to reach you and which is the reply-to address on invitations. We found no evidence that an incomplete form causes a delay, but it is the one step you fully control before you submit.

**3. Tell a rejection from a wait.** A rejected build needs a fix, not patience. Forum threads include cases such as [a Guideline 2.1(a) rejection with no specific feedback](https://developer.apple.com/forums/thread/845934). Read the guideline Apple cites, fix what it points to, and upload a new build. If the feedback is vague, say so in your support request.

**4. Be careful about resubmitting.** One developer reported that cancelling and uploading a new build with a higher build number stayed stuck in the same status ([thread 780968](https://developer.apple.com/forums/thread/780968)). That is a single report, and the thread does not show a fix. Do not assume a new upload will speed things up.

**5. Contact Apple with specifics.** Send the app name, bundle ID, build number, upload date and any case ID. Support replies have been slow or missing in the threads above, so keep a record of every message.

## A simple routine

This is our suggested routine, not an Apple rule:

| When | What to check | Why |
|---|---|---|
| Right after upload | Build status and beta description | Catch missing fields early |
| Each day | Is it still "Waiting for Review"? | Forum waits vary from hours to weeks |
| After a rejection | The guideline cited and the feedback | The fix depends on the guideline |
| After about a week with no movement | Contact Apple with specifics | Give support the details it needs |

## The 90-day window

Apple says a build is available to testers for 90 days, but its page does not say when that period starts. Do not set a tester deadline from an assumed start date. Once the build is approved, check what TestFlight shows for it.

## What we could not confirm

- Apple does not publish a review time, so no timing figure here is official.
- The forum threads are self-selected. We found no count of builds that cleared quickly.
- We could not open every thread. Some requests were rate-limited, so some details come from thread titles and search summaries.
- Apple's policies change. Re-check the overview page before you rely on any of this.

If your Apple Developer enrollment is also pending, [the Nepal enrollment checklist](/blog/apple-developer-account-nepal) covers that separately. If you need help with a web or app project, [get in touch with Saga](/contact).
