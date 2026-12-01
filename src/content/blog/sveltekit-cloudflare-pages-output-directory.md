---
title: SvelteKit on Cloudflare Pages: Which Output Directory?
description: For SvelteKit on Cloudflare Pages, the build output is usually .svelte-kit/cloudflare. Sources disagree, so check your build and fix a failed deploy.
date: 2026-12-01
tags: SvelteKit, Cloudflare Pages, web development, deployment, build settings, hosting
---

For a SvelteKit site on Cloudflare Pages, set the build output directory to `.svelte-kit/cloudflare`, choose the SvelteKit framework preset, and install `@sveltejs/adapter-cloudflare` so the build writes to that folder. This is what [Svelte's Cloudflare adapter page](https://svelte.dev/docs/kit/adapter-cloudflare) and Cloudflare's [build configuration table](https://developers.cloudflare.com/pages/configuration/build-configuration/index.md) list. Some older text says the folder becomes `build`, so do not copy a setting from an old tutorial without checking it.

## Why the sources disagree

Cloudflare's [SvelteKit guide for Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-a-svelte-kit-site/index.md) gives `.svelte-kit/cloudflare` as the output directory. A note in the same guide says that with this adapter the directory becomes `build` and must be configured to match. The two statements conflict. The build configuration table agrees with the `.svelte-kit/cloudflare` answer, so the note looks like leftover text from an earlier version. Neither page we could read shows a clear date, so treat the note as unconfirmed.

The conflict matters because Pages uploads the folder your build writes to. If the output setting points at a folder the build never creates, Pages has no correct output to serve.

## The settings to use

| Setting | Value |
| --- | --- |
| Framework preset | SvelteKit |
| Build command | `npm run build` (the Cloudflare guide also allows `vite build`) |
| Build output directory | `.svelte-kit/cloudflare` |
| Adapter | `@sveltejs/adapter-cloudflare`, set in `svelte.config.js` in place of the default adapter |

Install the adapter with `npm i -D @sveltejs/adapter-cloudflare`. The `-D` flag saves it as a development dependency, which is the form the Cloudflare guide uses.

## Check the folder on your own machine

Run the build locally and look at what it writes. If `.svelte-kit/cloudflare` appears after the build, your output setting matches. The Cloudflare guide compiles a SvelteKit app to a single `_worker.js` file for Pages, so you should find that file inside the folder.

If the folder is missing, first check that `svelte.config.js` imports the Cloudflare adapter and not the default one. Then check that the build finished without errors. A build that stops early leaves no output folder to deploy.

The Cloudflare guide also mentions a `CF_PAGES` variable. It says SvelteKit needs this value so the adapter detects the Pages platform, and gives an example of `CF_PAGES=1 vite build` for a local build. Read the current wording on that page before you rely on it, because local and CI builds can differ.

## When the GitHub Action cannot find the folder

Some teams deploy with GitHub Actions and the `cloudflare/pages-action`. A thread on [Answer Overflow](https://answeroverflow.com/m/1188101818320957550) reports a SvelteKit build that the action could not find, even though the adapter docs name `.svelte-kit/cloudflare`. The part of the thread we could read does not show an accepted fix, so treat it as a symptom, not a solution.

Three checks cover most of these failures:

1. **Spelling.** The output path must match the folder exactly. A missing dot or a small typo in the directory name is enough to break the deploy.
2. **Order.** The build step must finish before the deploy step runs. If the action deploys first, the folder does not exist yet.
3. **Source of truth.** Use the same path in the Pages settings, in the workflow file, and in your local check. If one place says `build` and another says `.svelte-kit/cloudflare`, pick one and update the others.

## Pages or Workers: pick the target first

Svelte's adapter docs say the adapter supports both Cloudflare Pages and Workers Static Assets. Cloudflare also has a separate [SvelteKit guide for Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/sveltekit/index.md), which shows a Workers deploy. The two guides do not use the same deploy path, so a tutorial can be right for one and wrong for the other.

The adapter's `routes` option, which customises the generated `_routes.json`, applies only to Pages. If you need that file, use the Pages path. Cloudflare's SvelteKit docs describe both `npx wrangler deploy` and Git-based deploys, so choose one method and follow its settings from start to finish. Mixing steps from two guides is a common cause of confusion.

## What to do next

Set the output directory, build locally, and confirm the folder and its `_worker.js` file exist before you push. Then trigger one deploy and check the live URL. If the build still fails, compare the error with the three checks above.

Cloudflare and Svelte update their docs often, so read the current build configuration page before you change a live site. If you want help setting up a SvelteKit project or moving an existing site onto Cloudflare, see our [web development services](/services/web-development) or [contact us](/contact).
