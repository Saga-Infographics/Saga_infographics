---
title: Lottie Expressions: What Survives an After Effects Export
description: Bodymovin exports only some After Effects expressions to Lottie. Lottie-web's changelog shows support growing by version. How to test yours and bake the rest.
date: 2026-12-09
tags: Lottie, After Effects, Bodymovin, expressions, motion graphics, web animation
---

Some After Effects expressions survive a Lottie export, and many do not. Which ones work depends on the expression, the Bodymovin version you exported with, and the Lottie player version your site loads. No single list is reliable for all three, so the safe method is to test each expression in the player you deploy, then turn any failing property into keyframes or rebuild it in code.

This post covers what the sources say as of December 2026. I could open the Lottie-web changelog. I could not open the official Lottie compatibility page, Bodymovin's own page or the forum threads from this session, so the claims from those come from search summaries and are marked as such.

## What the changelog shows about expressions

The clearest source I could open is the [lottie-web changelog on GitHub](https://www.github.com/airbnb/lottie-web/blob/master/History.md). It lists expression work in almost every major release line. A few entries show the direction of travel:

| Version | Changelog entry (paraphrased or quoted) |
|---|---|
| 4.0.0 | Oldest entry listed: "expressions" |
| 5.0.0 | "new expressions" |
| 5.4.4 | "Advanced option in Bodymovin extension to skip expression properties" |
| 5.7.0 | "Extension: baking keyframes for unsupported expressions" |
| 5.7.4 | Added support for `toWorldVec`, `fromWorldVec` and `getValueAtTime` on transforms |
| 5.7.9 | Added support for gradient fill expressions |
| 5.13.0 | Expressions can access unidimensional values by index |

Two points matter for a Saga-style workflow. First, support is incremental, so an article written before 2025 may describe a player that no longer behaves that way. Second, the page shows no release dates, so you cannot tell from it when each version shipped. Check the version numbers on your own project instead.

The 5.4.4 entry is the closest thing to an export setting in this changelog. It names an "advanced option" in the Bodymovin extension to skip expression properties. The entry does not say what the output looks like with that option on, so test both settings.

The 5.7.0 entry about baking keyframes is also useful, but the changelog does not say whether baking happens in the plugin or in the player tooling. It is listed under "Extension", which suggests the plugin side. Confirm it in your own export.

## What the forums report, and where they disagree

Search results pointed to several forum threads that describe failures. I could not open them, so treat these as leads:

- An Adobe Community thread reports that expressions break when a pre-comp is time-remapped, and that track mattes in some pre-comps render wrong on export. I found no confirmed fix.
- A Webflow forum thread about a wiggle effect says the effect did not carry over and that the Lottie player does not support it. The suggested fix is to convert the expression to keyframes before export. One reply says this does not always work with complex expressions.
- Another forum post reports that linked AI layers failed, and converting them to shapes fixed it.

The sources also disagree on the basic question. Some forum replies say Bodymovin cannot turn After Effects expressions into web JavaScript, so the behaviour has to be rebuilt in your app's code. The changelog entries above describe expression behaviour inside lottie-web, which suggests the player evaluates some expressions at runtime. Both can be true for different expressions, which is why a test is better than a rule.

The official compatibility list is the page that should settle this. Search results showed that the LottieFiles compatibility page for After Effects exists, but the copy I saw had a gap where expression details should be. I could not open it, so this post cannot give you the official list.

## How to test one expression before you ship

This is a method we suggest, not a result from a source. It isolates failures so you know which expression caused them.

1. **Build a test comp with one expression per layer.** Put a position wiggle, a time-based expression, an expression that reads another layer, and a shape expression on separate layers. If the whole file breaks, you cannot tell which layer caused it.
2. **Export with a named Bodymovin version.** Write down the version and whether the skip-expressions option is on. Repeat the export with the option on and off if you are not sure which one you need.
3. **Load the JSON in the same lottie-web version your site uses.** Use a small test page, not the live site. Check the animation at the start, middle and end, and at a few timestamps where the expression changes the motion.
4. **Compare with the After Effects preview frame by frame.** Note each layer that differs. A layer that looks right at one timestamp but drifts later is still a failure.
5. **Bake only the failing properties.** Convert the failing expression to keyframes, export again and retest. Forum reports say complex expressions often do not bake cleanly, so check the result rather than assuming it.
6. **Rebuild what still fails.** If baking does not work, the behaviour may need to live in your app's code, as some forum replies suggest.
7. **Test on the devices your visitors use.** Lottie rendering can differ between browsers. Test Safari on iPhone as well as Chrome, because the same file can look different across them.

Keep a simple log so the next export does not repeat the same tests:

| Layer | Expression | Bodymovin version | Player version | Matches preview? | Action |
|---|---|---|---|---|---|
| Logo wiggle | Wiggle on position | (your version) | (your version) | No | Bake or rebuild |
| Lower third | Time-based fade | (your version) | (your version) | Yes | Keep |

## What to take from this

Do not trust an expression list from an article, including this one, without checking the versions you use. The changelog shows that support has changed often, and the forum threads I could see show no dates, so a reported bug may already be fixed. Testing a short animation takes a while, but it is cheaper than finding a broken expression after a site launch.

If an animation on your site breaks after export and you want it checked or rebuilt, [Saga's motion graphics service](/services/motion-graphics) covers 2D and 3D motion graphics, lower thirds and logo animations. You can also [contact Saga](/contact) to talk through the file before you commit to a fix.

## Sources

- [lottie-web History.md (changelog), airbnb/lottie-web](https://www.github.com/airbnb/lottie-web/blob/master/History.md): opened; the version entries above are quoted or paraphrased from it.
- [Bodymovin on aescripts](https://aescripts.com/bodymovin/): search summary only; not opened.
- [Lottie compatibility, LottieFiles docs](https://docs.lottiefiles.com/en/integrations/after-effects/09_lottie-compatibility): search summary only; not opened.
- [Lottie vs After Effects Expression, LottieFiles forum](https://forum.lottiefiles.com/t/lottie-vs-after-effects-expression/2267): search result only; not opened.
- [Lottie AE wiggle effect, Webflow forum](https://discourse.webflow.com/t/lottie-ae-wiggle-effect-bodymovin-oh-my/100067): search result only; not opened.
- [Expressions breaking with time-remapped pre-comps in Bodymovin export, Adobe Community](https://community.adobe.com/questions-529/after-effects-expressions-breaking-with-time-remapped-pre-comps-in-bodymovin-export-60895): search result only; not opened.
