---
title: App Store Payments in Nepal: 5% Tax, $40 Minimum, VAT
description: Apple withholds 5% advance income tax on payments to a Nepal bank account and pays only above 40 USD. VAT, tax forms and bank setup explained.
date: 2026-12-27
tags: App Store Connect, Apple Developer, Nepal, developer payments, tax, app monetization
---

If your App Store earnings go to a Nepal-based bank account, Apple's help page says the payment is "subject to a 5% advance income tax", deducted by the local correspondent bank, and that Apple "isn't responsible for deducting or remitting this tax". The same Apple documents set a 40 USD minimum before a payment is sent, and say that Apple no longer remits Nepal VAT for local developers.

This post collects those Nepal-specific lines from Apple's own pages, which are spread across a help article, a tax news post and a legal exhibit. It is not tax advice. As of December 2026, Apple's pages leave some questions open, and we list them at the end.

## How does Apple pay developers with a Nepal bank account?

Apple's [overview of receiving payments](https://developer.apple.com/help/app-store-connect/getting-paid/overview-of-receiving-payments) lists four requirements before Apple pays you:

- A Paid Apps Agreement in effect.
- Banking information in App Store Connect. Payments go to the primary bank account on file when a payment is processed, and "payments to multiple or split bank accounts aren't supported".
- Proceeds above the minimum monthly payment threshold for each country or region where you sell.
- Any monthly invoicing requirements that apply in your country or region.

If you meet them, Apple says payments are made "to the bank account and the currency you provided within 45 days of the last day of the fiscal month in which the transaction was completed". They go by direct deposit or electronic funds transfer, and Apple's bank combines proceeds per currency into one payment per fiscal month. Your own bank or an intermediary bank may charge fees, which reduces what lands in your account. Apple's bank converts amounts into your account currency, usually at the spot rate on the payment date or up to three business days before.

## Is there tax on Apple payments to a Nepal bank account?

Yes, according to Apple. The overview page has a Nepal line: "If you have a Nepal-based bank account, your payments from Apple will be subject to a 5% advance income tax (rate may be subject to change under the local tax regulations), deducted from your payment by the local correspondent bank and settled with the local tax authority in Nepal."

What that means in practice, based on Apple's wording:

- The 5% is taken by the bank in Nepal, not by Apple. Apple says it is not responsible for deducting or remitting it.
- The rate "may be subject to change", so check the live page before you plan around it. Other guides may quote a different figure. The page we read in December 2026 says 5%.
- If Apple pays you 100 USD, a 5% deduction would leave 95 USD before bank fees. This is our arithmetic. Apple's page does not say whether the 5% is taken on the gross payment amount or on something else, so ask your bank.
- Apple's page does not say whether the 5% counts as a credit against your income tax. We could not verify that. Ask an accountant who knows Nepal's rules before you file.

## What is the minimum App Store payout for Nepal?

Apple's [minimum payment threshold page](https://developer.apple.com/help/app-store-connect/reference/reporting/minimum-payment-threshold) says that before a payment can be sent, you must meet the threshold. If your bank country and account currency appear in its table, you must exceed that row's amount. For "all other combinations", you must exceed **40 USD**.

We found no Nepal row in that table. So our reading is that the 40 USD default applies to a Nepal bank account, whatever the currency. The page does not name Nepal, so treat that as our reading and check the table again before you rely on it. The page also does not explain what happens to proceeds that stay below the threshold, only that payment is not sent until you meet it.

## Does Apple pay VAT for developers in Nepal?

The history is short but changed direction, so the dates matter.

1. **June 2024.** Apple's [tax and price news from 6 June 2024](https://developer.apple.com/news/?id=snw2iznw) listed "Nepal: VAT introduction of 13% and digital services tax of 2%" for the Nepal storefront. It said Exhibit B of the Paid Applications Agreement was updated to show that Apple collects and remits applicable taxes in Nepal, among other countries.
2. **November 2024.** Apple's [news post from 14 November 2024](https://developer.apple.com/news/?id=onjo01rj) says: "Nepal: Apple no longer remits Nepal value-added tax (VAT) for local developers and proceeds were increased accordingly." Exhibit B was updated to match.
3. **Now.** The current [Exhibits to Schedule 2 and 3](https://developer.apple.com/support/downloads/terms/exhibits/Exhibits-to-Schedule-2-and-3-English-UK.pdf) (the copy we read was dated 18 November 2026) still lists Nepal in Exhibit B, but with a note that it is "solely applicable to non-resident Developers". For local developers, "Apple shall not collect and remit taxes", and those developers are "solely responsible for the collection and remittance of such taxes as may be required by local law".

The same note says that, for working out Apple's commission, Apple "will estimate the VAT amount based on information local Developers provide for their tax category selection". It deducts that estimated tax from the customer price before it calculates the commission.

So the later notice and the current exhibit agree. A developer who is resident in Nepal handles VAT under Nepali law, and Apple does not remit it for them. Whether you must register for VAT, and at what turnover, is a question for Nepal's tax authority or your accountant. We could not open Nepal's Inland Revenue Department site from our research environment, so this post does not state any threshold.

## How does the tax category change your proceeds?

Apple's [tax category page](https://developer.apple.com/help/app-store-connect/manage-app-information/set-a-tax-category) says the category you pick for each app is used in Apple's tax calculation, and that it "may result in changes to your proceeds, as proceeds are calculated based on the price of your app or In-App Purchase, minus any applicable taxes". If you change nothing, apps and In-App Purchases get the App Store software category. Admin or App Manager can change it, changes affect only future transactions, and Apple says choosing an inappropriate category breaks your obligations under its agreements and local tax laws. Apple's advice is to consult a tax advisor.

Because Apple's VAT estimate for local developers depends on this selection, ask your accountant which category fits your app before you submit it.

## How do you add a Nepal bank account in App Store Connect?

Apple's [Enter banking information](https://developer.apple.com/help/app-store-connect/manage-banking-information/enter-banking-information) page gives these conditions and steps:

1. Sign the Paid Apps Agreement first. The Account Holder does this. Apple says you cannot add banking information before it.
2. Submit the required tax forms. Apple's [tax forms overview](https://developer.apple.com/help/app-store-connect/manage-tax-information/provide-tax-information/) says that outside the United States, "the W-8BEN, W-8BEN-E, or W-8ECI may be required", and that App Store Connect asks questions to point you to the right one. Roles allowed: Account Holder, Admin or Finance.
3. Go to **Business**, open the **Agreements** tab, find **Bank Accounts**, click **Add Bank Account**, and choose your bank's country or region.
4. Fill in the bank currency, account type, account number and holder details exactly as they appear at your bank. Apple warns that a mismatch may cause the payment to be rejected.

Details that trip people up, all from Apple's pages:

- Give details for your bank, "not an intermediary or correspondent bank".
- The account number must use English letters or numbers only and include all leading zeros. The account holder name must match the bank account exactly, in English letters or numbers.
- Do not enter a currency you are not sure the account supports.
- If an Admin or Finance user adds or replaces the account, the Account Holder must approve it. After approval Apple says it is processed within 24 hours. If it is not approved within 30 days, it is not updated.
- A change made after payment processing has started for the fiscal month may not take effect until a later payment.
- If you cannot find your bank in App Store Connect, Apple says "it may be that Apple can't send payments to that bank".

## What do Apple's pages not tell you about Nepal?

- **Which Nepal banks work.** Apple's pages do not list supported bank countries or banks. We did not find a statement that Nepal-based accounts are accepted in the Add Bank Account list, other than the Nepal tax line that assumes such accounts exist. Some guides in search results say Nepal is not directly supported for payouts. We could not open them to check, so treat that as unverified. The only way to be sure is to look at the country list in your own App Store Connect account.
- **Tax treatment of the 5%.** Whether it can be credited, and how to report it, depends on Nepali rules we could not read.
- **VAT registration for local developers.** Apple says local developers are responsible for the VAT they owe. It does not say when you must register.
- **Foreign exchange rules.** Apple does not discuss Nepal's rules on receiving foreign currency. Ask your bank.

Apple's pages change, so re-read them before acting. We read them on 27 December 2026. For the account side, see our posts on the [Apple developer account in Nepal](/blog/apple-developer-account-nepal) and [Google Play's country table](/blog/google-play-developer-account-nepal), which explains why paid-app payouts on Play are a separate problem. If you plan a paid app or subscription and want help scoping the build, see our [web development service](/services/web-development) or [contact us](/contact).

## Sources

- [App Store Connect Help: Overview of receiving payments](https://developer.apple.com/help/app-store-connect/getting-paid/overview-of-receiving-payments)
- [App Store Connect Help: Minimum payment threshold](https://developer.apple.com/help/app-store-connect/reference/reporting/minimum-payment-threshold)
- [App Store Connect Help: Enter banking information](https://developer.apple.com/help/app-store-connect/manage-banking-information/enter-banking-information)
- [App Store Connect Help: Tax forms overview](https://developer.apple.com/help/app-store-connect/manage-tax-information/provide-tax-information/)
- [App Store Connect Help: Set a tax category](https://developer.apple.com/help/app-store-connect/manage-app-information/set-a-tax-category)
- [Apple Developer News, 6 June 2024: Price and tax updates](https://developer.apple.com/news/?id=snw2iznw)
- [Apple Developer News, 14 November 2024: Price and tax updates](https://developer.apple.com/news/?id=onjo01rj)
- [Apple: Exhibits to Schedule 2 and 3 (Paid Applications Agreement)](https://developer.apple.com/support/downloads/terms/exhibits/Exhibits-to-Schedule-2-and-3-English-UK.pdf)
