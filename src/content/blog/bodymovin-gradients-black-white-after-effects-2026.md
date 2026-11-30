---
title: Bodymovin Gradients Black and White in After Effects 2026
description: Gradients can export as black and white through Bodymovin after After Effects 26.0. Reports disagree on fixes, so here is how to test, isolate and report it.
date: 2026-11-30
tags: After Effects, Lottie, Bodymovin, motion graphics, web animation, troubleshooting
---

Gradient fills can come out grey or black and white when you export a Lottie JSON file with the Bodymovin plugin, according to 2026 forum reports that followed the After Effects 26.0 update. As of 30 November 2026 we found no official Adobe or Bodymovin fix in the sources we could read, and the workarounds people suggest contradict each other. The practical approach is to isolate the gradient in a small test comp, change one setting at a time, and check the exported file in a Lottie player before you deliver it.

## What people are reporting

After Effects 26.0 shipped in January 2026 ([CG Channel, January 2026](https://www.cgchannel.com/2026/01/adobe-releases-after-effects-26-0-with-native-substance-support/)). The gradient reports started after it:

- An [Adobe Community bug report](https://community.adobe.com/bug-reports-528/color-gradients-exports-through-bodymovin-as-black-and-white-in-new-ae-26-0-1547625) says gradients that exported correctly in After Effects 25 come out black and white in 26.0. The poster says that setting the colour working space to None and saving first did not help.
- A [second 2026 thread](https://community.adobe.com/bug-reports-528/gradient-rendering-issue-grayscale-in-lottie-bodymovin-after-after-effects-2026-v26-0-update-1553388) reports the same grayscale output, and a reply says the latest Bodymovin build still showed it.
- An [older LottieFiles forum thread](https://forum.lottiefiles.com/t/gradient-black-and-white-issue/2299) says that saving the project before export fixed the problem for its author. That advice predates 26.0, so it may no longer hold.
- A [Medium article](https://medium.com/@mehdiboumendjel/after-effects-x-bodymovin-x-lottie-gradients-black-white-rendering-issue-1ab36f2a2353) reports that switching the gradient's colour model from HSL to RGB fixed the output for its author.
- An [Adobe Community thread about a Bodymovin plugin that stopped working](https://community.adobe.com/questions-529/bodymovin-plugin-suddenly-stopped-working-1654149) describes a JSON export failure in November 2026. An Adobe Community manager replied that Bodymovin is a third-party plug-in and its developer should be contacted.

These are reports, not confirmed fixes. The sources conflict on whether saving helps.

## Start with a test comp, not your full project

Make a new composition with one shape layer and one gradient fill. Export it, then open the JSON in a player. If the minimal file is correct, the problem sits somewhere else in your project. If the minimal file is also wrong, you have a clean bug report.

Then change one thing at a time, and export each version to a separate file:

| Test | What to change | What it tells you |
|---|---|---|
| Colour model | Set the gradient to RGB instead of HSL | The Medium author reports this fixed it. Check the output yourself. |
| Gradient source | Use a gradient fill on a shape, not an Effects-menu gradient such as CC Gradient Ramp | Forum posts say Lottie does not support Effects-menu items. The lottie-web README does not list effects as supported. |
| Save state | Export once after saving the project and once with unsaved edits | The older advice and the 2026 reports disagree, so your own result is what counts. |
| Version | Export the same comp in After Effects 2025 and 2026, if you have both | A clean 2025 file and a broken 2026 file point to the update. |
| Interface language | Switch to English and rename layers in English | A common forum tip. We found no source that tested it, so treat it as a last resort. |

Keep the export destination and settings the same for every run, so the only variable is the change you made.

## Check what Lottie can play

Before you blame the exporter, check whether the feature is supported at all. The [lottie-web README](https://github.com/airbnb/lottie-web) lists these as supported:

- Precomps, shapes, solids, images, null objects and text layers
- Masks and inverted masks, though other mask modes are not supported
- Time remapping
- Rectangle, ellipse and star shapes
- Expressions, which the README covers on a separate wiki page

It lists image sequences, videos and audio as unsupported, and it says that stretching a layer to a negative value breaks its data. It does not mention Effects-menu items at all, which is why the shape-fill test above is worth running.

The README also recommends converting image and AI layers to shapes with "Create Shapes from Vector Layers." If a gradient sits inside an imported image or a vector file, that conversion is a good test to run alongside the colour-model test.

## Check the output in a player

Export the JSON and load it into a Lottie player before you hand it over. Check the gradient in the player, not only in After Effects. If the After Effects preview looks right and the player shows grey, the problem is in the export, not in your project design. Test on the same platform your site or app uses.

## If nothing works

1. **Keep a working After Effects version for exports.** A forum reply suggests installing After Effects 2025 alongside 2026 and exporting from the older version. This is community advice, not an Adobe fix.
2. **Report it with a minimal file.** The Adobe posts say the gradient problem is already on the Bodymovin GitHub. We could not confirm that. A fetch of the exporter's repository address returned the lottie-web page, so we could not check the plugin's maintenance status. Search the issues first, then attach the test comp, your After Effects and plugin versions, and both JSON files.
3. **Try another exporter.** LottieFiles sells its own After Effects plugin on [aescripts](https://aescripts.com/lottiefiles/). We could not check whether it handles gradients in After Effects 26.0, so run the same minimal comp through it before you switch a whole project.
4. **Change the design.** A decorative gradient can often become a flat colour with a second shape on top. A complex gradient that must match a brand may be better as a short video or a static image. Our [guide to large Lottie files](/blog/why-is-my-lottie-file-so-big) explains when video is the better choice.

## What we could not check

We could not open the Adobe Community, LottieFiles, Medium, aescripts or CG Channel pages from this session, so the forum details above come from search summaries and the release date comes from a search result. We did not run After Effects 26.0 ourselves. The reports disagree on whether saving first helps, and none we read says whether every gradient is affected or only some. Run the test comp on your own machine before you trust any single fix.

If you need an animation for your website and would rather not debug an export, the [motion graphics service](/services/motion-graphics) is the place to start, and you can [contact us](/contact) with your file and target platform.
