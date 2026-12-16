---
title: SvelteKit 3 Migration Guide: What Breaks First (2026)
description: SvelteKit 3 moves config into Vite, swaps $lib for #lib and removes $app/stores. Upgrade from 2.x in steps, then check the Cloudflare adapter.
date: 2026-12-15
tags: SvelteKit, SvelteKit 3, migration, web development, Cloudflare Pages, Vite, upgrade
---

To move a SvelteKit 2 app to SvelteKit 3, upgrade to the latest 2.x first, clear its deprecation warnings, run `npx sv migrate sveltekit-3`, then work through the TODO list the tool writes. The biggest code changes are the move of configuration out of `svelte.config.js`, the replacement of the `$lib` alias with `#lib` imports, and the removal of `$app/stores`. [Netlify's changelog](https://www.netlify.com/changelog/2026-10-01-sveltekit-3/) dates the release to 1 October 2026. Some sources still call it a release candidate, so check the current status on svelte.dev.

As of December 2026, the official migration guide lives at [next.svelte.dev](https://next.svelte.dev/docs/kit/migrating-to-sveltekit-3). We could not open that page while writing this post, so the details below come from search summaries of the guide and from third-party write-ups. Confirm each one against the guide before you change code.

## Step 1: Upgrade to the latest 2.x and clear the warnings

Do not jump straight to 3. The [release candidate announcement](https://svelte.dev/blog/sveltekit-3-release-candidate) and a [ByteIota guide to the breaking changes](https://byteiota.com/sveltekit-3-0-ships-breaking-changes-and-how-to-fix/) both describe the same path: move to the newest 2.x release, so SvelteKit 2 prints targeted deprecation warnings for anything that will change. Fix every warning on 2.x, then make the jump. Commit your work before the next step, so you can review the tool's changes as one diff.

## Step 2: Run the migrator and search its TODO list

Run `npx sv migrate sveltekit-3`. One guide suggests adding `--tasks all --confirm`, which is a single source's advice. The tool automates what it can and marks the rest with comments. The sources name them `@migration` in one place and `@migration-task` in another, so search for both. Work through each one until the search comes back empty.

## Step 3: Move config from svelte.config.js to vite.config

SvelteKit 3 no longer reads `svelte.config.js`. Sources agree that the settings move into the `sveltekit()` plugin call in your Vite config, and the adapter goes there too. This is the general shape they describe. Check option names in the guide, because the summaries do not list every one:

```ts
// vite.config.ts
import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-cloudflare';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit({ adapter: adapter() })]
});
```

## Step 4: Replace $lib with #lib

Sources say `#lib` replaces the `$lib` alias. You define it yourself as a Node subpath import in the `imports` field of `package.json`:

```json
"imports": {
  "#lib": "./src/lib/index.ts",
  "#lib/*": "./src/lib/*"
}
```

One source says imports now need file extensions, so `$lib/foo` becomes `#lib/foo.js`. Only that source says so, so test it on one file first. The same RC summary says `tsconfig.json` should extend `$app/tsconfig`. Netlify's changelog points to this alias as the change you are most likely to hit.

## Step 5: Remove $app/stores and the old $app/paths exports

The changelog lists the removal of `$app/stores`, and of `base`, `assets` and `resolveRoute` from `$app/paths`. Search your code for each name. One guide calls the `$app/stores` removal the change most likely to break an existing app. The summaries we read do not name a replacement for every item, so take each replacement from the guide.

## Step 6: Check the Cloudflare adapter and Pages

Svelte's [Cloudflare adapter page](https://svelte.dev/docs/kit/adapter-cloudflare) says `adapter-cloudflare` supports all SvelteKit features and builds for both Workers Static Assets and Pages. Its older sibling, `adapter-cloudflare-workers`, is deprecated. If you plan to move from Pages to Workers, [Cloudflare's migration guide](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/) lists the steps: remove the adapter's `routes` option and any `_routes.json` file, replace the `wrangler pages` commands with `wrangler dev` and `wrangler deploy`, and move from the Pages Git integration to Workers Builds.

If you stay on Pages, our [earlier guide to the Cloudflare output directory](/blog/sveltekit-cloudflare-pages-output-directory) still applies, with one correction. It tells you to set the adapter in `svelte.config.js`. That is the SvelteKit 2 location. On SvelteKit 3, set it in `vite.config`, as in Step 3. Then confirm the output folder your build writes, using the earlier post's checks. One summary also reports that Cloudflare bindings read through `platform` no longer work in SvelteKit 3. We could not confirm that from a second source, so search your code for `platform.env` and test it after the migrator runs.

## Step 7: Check the smaller changes

These come from the RC summary and OpenReplay, and each has only one or two sources:

- **Cookies:** cookie v2 accepts only ASCII names, and `path` defaults to `/`.
- **CSRF:** `csrf.trustedOrigins` replaces `csrf.checkOrigin`.
- **Version polling:** `version.pollInterval` now defaults to one hour.

## Where the sources disagree

| Point | What the sources say | What to do |
| --- | --- | --- |
| Release status | The svelte.dev post is an RC announcement. Netlify's changelog and an OpenReplay article date the release to 1 October 2026. | Check svelte.dev for the current status. |
| Minimum Svelte version | One source gives 5.57.1. Another gives 5.56.4. | Check the guide, then check the version in `package.json`. |
| Migrator's Svelte range | A ByteIota post says `sv migrate` sets `svelte` to `^5.56.4`, below the `^5.57.1` peer range. | After the migrator runs, check `package.json` and reinstall before you build. |
| Node, TypeScript, Vite | Node 22.17, TypeScript 6, Vite 8.0.12 and `@sveltejs/vite-plugin-svelte` 7 appear across several sources. | Use the versions in the guide. |

Most of the upgrade is mechanical, but the config move and the adapter step are where a build is most likely to fail. Run a full build and a deploy preview after each step, not only at the end. If you want help planning a SvelteKit upgrade for your site, see our [web development services](/services/web-development) or [contact us](/contact).
