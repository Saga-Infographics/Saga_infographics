---
title: Sitemap Couldn't Fetch in Search Console: What to Check
description: Search Console says "couldn't fetch" even when your sitemap loads. What each status means, the checks to run on your server, and when to wait.
date: 2026-12-05
tags: Google Search Console, sitemap, SEO, technical SEO, web development, troubleshooting
---

"Couldn't fetch" in Google Search Console means Google's last attempt to read your sitemap file failed, or Google has not reached the file yet. It is not a verdict on your pages. Check that the sitemap URL loads publicly as XML, that your host or CDN is not blocking Googlebot, and that the server answers quickly. If all of that is fine, the cause may be on Google's side, and waiting is part of the fix.

## What the status means

Google's [Sitemaps report help page](https://support.google.com/webmasters/answer/7451001?hl=en) lists each sitemap with the result of its latest read. "Success" means the file was fetched and read without errors. "Couldn't fetch" means Google could not retrieve the sitemap. The report does not say why it failed, and it does not tell you whether the pages inside the sitemap are indexed. Google's help notes that a sitemap listing a URL is no guarantee that the URL will be crawled or indexed.

Keep those two questions apart. The sitemap status is about one file. Indexing is about each page.

## Why a working sitemap can still show the error

Sources point to two common causes.

- **The server could not serve Googlebot.** [Search Engine Journal's write-up](https://www.searchenginejournal.com/google-explains-couldnt-fetch-sitemap-errors/592040/) says that if the server is overloaded, or Google has used up the site's available crawl capacity, Search Console may show "couldn't fetch."
- **Google has not got to the file.** A [ppc.land report](https://ppc.land/google-may-skip-sitemaps-on-sites-it-deems-low-quality/) on a podcast episode published on 1 October 2026 says John Mueller described the status as often unrelated to the XML itself. In that account, Google may be too busy, or see too little demand for the file, to fetch it. Listen to the episode yourself before relying on the detail, since I could only read the report.

## A checklist to run in order

1. **Open the sitemap URL in a private window.** It should load without a login, return XML, and not redirect to another domain or to plain http. Check the address for typos and stray spaces. Community threads, such as this [Shopify Community question](https://community.shopify.com/t/why-is-my-sitemap-xml-not-fetching-and-how-can-i-fix-it/2255), list mistyped or inaccessible sitemap URLs among the usual causes.
2. **Check bot protection.** Firewall rules, bot filters and CDN security settings can block Googlebot while a normal browser gets through. Look at your host's and CDN's bot settings. This is general practice, not a source-backed rule.
3. **Check response time.** Request the sitemap a few times and watch how long it takes. If your server is slow under load, Googlebot may fail to read the file, as the Search Engine Journal write-up describes.
4. **Confirm robots.txt does not block the sitemap.** The file should be reachable and, if you declare it there, listed with the correct address.
5. **Test key pages directly.** Use URL Inspection on your most important pages. A sitemap error does not by itself mean those pages cannot be crawled.
6. **Wait before resubmitting again.** Google has not published a fixed timeline for reading sitemaps. A [2023 Google Community thread](https://support.google.com/webmasters/thread/205521565/how-soon-should-i-expect-google-to-index-a-submitted-sitemap?hl=en) reports Mueller saying there are no set timelines for crawling. Other threads report delays of days, weeks or even a month, and some users say resubmitting did not help.

## Pending and "couldn't fetch" are not the same

Sources disagree about how the two statuses relate. A [2019 Google Community thread](https://support.google.com/webmasters/thread/3105916/sitemap-could-not-be-read-in-new-gsc) claims that "couldn't fetch" was a display bug and that "Pending" was the real status. That is one user's claim from 2019, and I found nothing newer that confirms or rejects it. Treat it as unverified.

In practice, the table below is a safer reading:

| What you see | Likely meaning | First check |
|---|---|---|
| Couldn't fetch, and the URL fails in a private window | Access, DNS or redirect problem | Fix the address, host or bot rules |
| Couldn't fetch, but the URL loads quickly | Server load, or Google has not reached it | Check response time, then wait |
| Pending | Google has not read the file yet | Confirm the XML is well formed and wait |
| Success, but pages are missing from results | The file was read; indexing is separate | Use URL Inspection on key pages |

## When to stop waiting

If the sitemap loads in a private window, responds quickly, is not blocked by robots.txt or bot rules, and still shows an error for a long time, the problem is usually not in one file. Check your indexing reports and the pages that matter most. Long delays are common in the community threads, so do not resubmit the same file every day.

A sitemap is one signal among several. Crawlable links, fast responses and clean page addresses all help Google find and read your site. If you are planning a new site or want to talk through an existing one, see our [web development service](/services/web-development) or [contact us](/contact).

Search Console also has a newer view for AI features. See our note on the [generative AI report](/blog/search-console-generative-ai-report).
