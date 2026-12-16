---
title: Static Site Contact Form on Cloudflare Pages (2026)
description: A static Cloudflare Pages site has no server for forms. Compare a hosted form service, a Pages Function and Turnstile spam checks before you build.
date: 2026-12-13
tags: web development, contact form, Cloudflare Pages, Cloudflare Turnstile, Pages Functions, static sites
---

A static site on Cloudflare Pages has no server of its own, so a contact form needs somewhere else to send its data. You have three practical options: point the form at a hosted form service, write a small Pages Function that receives the submission, or use a `mailto:` link that opens the visitor's email app. A hosted service is the quickest route. If you want the handling under your own control, write a Pages Function and check a Turnstile token on the server before you send anything.

As of December 2026, we checked these points against search summaries of Cloudflare's documentation and a few third-party guides. Open the linked pages before you build, because limits and menu names change.

## Why a static form needs help

A static site only serves files. When a visitor presses submit, the browser sends a POST request to the address in the form's `action` attribute, and something has to accept it. Cloudflare's [forms tutorial for Pages Functions](https://developers.cloudflare.com/pages/tutorials/forms/) shows the built-in route: a file in a `functions` folder exports a handler for POST requests. Without that file, or a third-party service, the submission has nowhere to go.

## Option 1: a hosted form service

Cloudflare's own [Formspree tutorial](https://developers.cloudflare.com/pages/tutorials/add-an-html-form-with-formspree/) takes this route. You write the form in plain HTML, point its `action` at the service, and the service stores the message and emails it to you. You write no server code.

The trade-off is that a third party handles the personal data people type into your form. Free-plan submission limits also change, so check the vendor's pricing page before you rely on one.

## Option 2: a Pages Function you control

A Pages Function is a small server-side file that Cloudflare runs when the form is posted. A common layout puts the file at `functions/api/submit.js`, exports `onRequestPost`, and reads the form fields with `context.request.formData()`. Cloudflare's [refactoring guide](https://developers.cloudflare.com/pages/how-to/refactor-a-worker-to-pages-functions/) reads the body this way, then checks the method before it processes anything.

```js
// functions/api/submit.js
export async function onRequestPost(context) {
  const form = await context.request.formData();
  const data = Object.fromEntries(form);

  // 1. Drop the submission if the hidden honeypot field was filled in.
  if (data.website) return new Response('OK', { status: 200 });

  // 2. Verify the Turnstile token on the server, using a secret from context.env.
  // 3. Send the message with the email or storage service you chose.

  return new Response('Thanks', { status: 200 });
}
```

Read the body only once. If you call `request.formData()`, reading `request.body` afterwards throws an error, according to a [Workers example](https://developers.cloudflare.com/workers/examples/read-post/). Keep the Turnstile secret in your Pages environment settings, not in the HTML.

## Option 3: a mailto link

A `mailto:` link needs no backend. It opens the visitor's own email app with an address and subject filled in. It cannot store submissions, has no spam filter, and fails for visitors who have no mail app set up. Use it only as a last resort or as a backup next to a real form.

## Comparing the three options

| Approach | Where the data goes | Code you maintain | Spam check | Main trade-off |
| --- | --- | --- | --- | --- |
| Hosted form service | The vendor, then your inbox | Form HTML only | Vendor settings, often with Turnstile | A third party handles the data, and free limits change |
| Pages Function | Your code, then your chosen mail or storage | A function file and secrets | You write the Turnstile check | You handle errors, sending and spam rules |
| `mailto:` link | The visitor's own email app | None | None | No storage, no filter, and some visitors cannot use it |

## Check Turnstile on the server

Turnstile is Cloudflare's challenge widget. The token it creates has to be checked on your server, not in the browser. Cloudflare's [server-side validation guide](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) says a token can be invalid, expired or already used, so skipping the server check leaves the form open.

Three details matter in practice, based on Cloudflare's [token validation page](https://developers.cloudflare.com/turnstile/turnstile-analytics/token-validation/):

- A token is valid for 300 seconds (5 minutes) from when it was generated.
- Each token is meant to be used once. A second check of the same token returns an error saying it was already consumed.
- Reuse detection is not instant. Cloudflare says redemption state takes time to spread across its network, so do not rely on Turnstile alone to block an immediate replay. Add a rate limit or your own duplicate check if the form is a target.

If your handler retries a validation request after a timeout, the retry can fail for a real visitor. Cloudflare's docs describe an `idempotency_key` parameter for safe retries. Check the current parameter name in the guide before you use it.

## Email delivery needs a test

One personal blog from June 2026 reports that a Pages Function could not send email through Cloudflare's email binding, which it describes as Workers-only. Its workaround is a separate Worker on a route under the same domain, so the form still posts to your own site. We could not confirm this against Cloudflare's docs, so treat it as a lead to test, not a rule. Send a real test message through your chosen path before you launch.

The same blog suggests a honeypot field as a cheap first filter. The idea is that visitors never see the hidden input, so any value in it is a warning sign. The function can drop such submissions before it runs any other check. This tip comes from one source, so test it on your own form.

## Before you launch

- Submit the form from a private browser window and from a phone, and confirm the message arrives.
- Submit a bad Turnstile token on purpose and check that the function rejects it.
- Tell visitors what you collect and where it is sent. Data protection rules vary by country, so if you collect personal data from clients, ask a qualified adviser to check your wording.
- Set a reminder to check submission limits or pricing every few months, because hosted plans change.

If you would rather have a tested enquiry form built into your site than maintain one yourself, look at our [web development](/services/web-development) service or [contact Saga](/contact) to talk about your project.
