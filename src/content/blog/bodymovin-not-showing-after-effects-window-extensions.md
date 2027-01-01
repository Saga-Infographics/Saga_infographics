---
title: Bodymovin Not Showing in After Effects? 6 Checks (2027)
description: Bodymovin missing from Window > Extensions in After Effects? Check the install folder, PlayerDebugMode, your CEP version and duplicate copies.
date: 2027-01-01
tags: Bodymovin, Lottie, After Effects, Window Extensions, motion graphics, troubleshooting
---

If Bodymovin is not in the After Effects menu, the usual cause is that the panel is not in a folder After Effects reads, or that a manually copied (unpacked) copy is missing the `PlayerDebugMode` flag. Check the menu path first, then the install folder, then the flag, then whether two copies of the panel conflict. The sources I could open support those four checks. Several other commonly repeated fixes (such as running After Effects as administrator) come only from forum threads I could not open, so I mark them as unverified below.

This post is as of January 2027. The lottie-web README and Adobe's CEP developer documentation on GitHub opened; the Adobe Community threads, aescripts and Adobe Exchange pages did not, so anything from them is a lead, not a confirmed fix.

## Where is Bodymovin in After Effects?

The lottie-web README says to open your project and pick the extension at **Window > Extensions > bodymovin**. A panel with a Compositions tab then lists the compositions in your project ([lottie-web README](https://github.com/airbnb/lottie-web)).

Bodymovin is an extension panel, not a regular After Effects effect or script. Adobe's developer documentation calls this kind of panel a CEP HTML extension. So it will not appear in the Effects & Presets panel or under File > Scripts. If you are looking there, stop: go to Window > Extensions.

## 1. Did you install it with After Effects closed?

The README lists two recommended ways to get the plugin: the aescripts page or Adobe Exchange. It also lists installing the `.zxp` file with a ZXP installer. Its manual option starts with "Close After Effects". I could not open the aescripts or Adobe Exchange pages, so I cannot say what their own instructions say.

The practical rule: close After Effects fully, install, then start it again. Adobe's CEP documentation lists third-party tools for installing ZXP files, including Adobe's Extension Manager command-line tool and a few community installers ([CEP-Resources README](https://github.com/Adobe-CEP/CEP-Resources)). It also links an end-of-life announcement for Extension Manager without explaining it, so check which installer you are using.

## 2. Is the panel in a folder After Effects reads?

Adobe's CEP 12 cookbook lists where extensions are loaded from ([CEP 12 HTML Extension Cookbook](https://github.com/Adobe-CEP/CEP-Resources/blob/master/CEP_12.x/Documentation/CEP%2012%20HTML%20Extension%20Cookbook.md)):

| Where | Windows | macOS |
|---|---|---|
| System folder | `C:\Program Files (x86)\Common Files\Adobe\CEP\extensions` (also `C:\Program Files\Common Files\Adobe\CEP\extensions`) | `/Library/Application Support/Adobe/CEP/extensions` |
| Per-user folder | `C:\Users\<USERNAME>\AppData\Roaming\Adobe\CEP\extensions` | `~/Library/Application Support/Adobe/CEP/extensions` |

The lottie-web README's manual option uses the same places: the Program Files (x86) or AppData folder on Windows, and `/Library/Application Support/Adobe/CEP/extensions/bodymovin` on macOS. On macOS the per-user path starts with `~`, which is your own Library folder, not the system Library at the top of the disk. Make sure you used the right one.

Two details from the documentation help when you copy files by hand:

- The extension goes in its own folder (the README uses a folder named `bodymovin`). Extract the archive and check that you did not end up with a folder inside a folder. That nesting check is our suggestion, not a quote from the README.
- The character `#` is not allowed in an extension folder path on Windows or macOS. The documentation says this is because the browser engine inside the panel treats `#` as a delimiter.

## 3. Do you need PlayerDebugMode?

If you copied the unpacked extension into the folder yourself, the README's manual option also tells you to set a `PlayerDebugMode` value. Adobe's documentation explains what it does: it lets you bypass the signature check on extensions and show debug extensions in the host application. It is meant for extension developers.

The README gives the older `CSXS.6` key. Adobe's cookbook says the number is the CEP version, so replace it with the version your After Effects uses. The cookbook's table lists After Effects versions against CEP versions:

| After Effects version | CEP version |
|---|---|
| 16 and 17 | CEP 9 |
| 17.1.4 | CEP 10 |
| 18.4 | CEP 11 |
| 25.0 | CEP 12 |

The table stops at 25.0. I could not confirm which CEP version newer After Effects releases use, so check Help > About After Effects for your version and look for the `CSXS.*` keys that already exist on your computer.

The cookbook's commands:

- **Windows:** in the registry editor, open `HKEY_CURRENT_USER/Software/Adobe/CSXS.12` and add an entry named `PlayerDebugMode`, type String, value `1`.
- **macOS:** in Terminal, run `defaults write com.adobe.CSXS.12 PlayerDebugMode 1`.

Replace `12` with your CEP version. On macOS, the cookbook warns that plist changes may not take effect straight away because of caching. It gives two fixes: kill the `cfprefsd` process (it restarts by itself), or restart or log out and back in.

Because the flag bypasses signature checks, I would only set it if you installed the unpacked folder yourself. If you used a signed `.zxp` installer, skip this step. Whether the current Bodymovin release needs the flag after a normal ZXP install is not stated in the README, so I cannot say.

## 4. Could two copies of Bodymovin be in different folders?

Adobe's cookbook describes how CEP picks an extension when more than one is installed. It searches the product folder, then the system folder, then the per-user folder. If two extensions share the same bundle ID, the one with the higher version loads. If the versions match, the one whose manifest file was modified most recently loads, and if that also matches, the first one found loads.

So an old copy in one folder and a new copy in another does not mean both run. You may be opening the old one. If you reinstalled and nothing changed, look in all the folders in the table above and remove the copy you do not want, with After Effects closed.

## 5. Does the panel open, but the export fails?

That is a different problem. The README asks you to turn on a scripting preference after installing:

- **Windows:** Edit > Preferences > Scripting & Expressions, then tick "Allow Scripts to Write Files and Access Network".
- **macOS:** Adobe After Effects > Preferences > Scripting & Expressions, then tick the same option.

For old versions of After Effects, the README puts the same option under Preferences > General.

If the export works but the animation looks wrong, that is a separate issue: see [why Bodymovin gradients turn black and white](/blog/bodymovin-gradients-black-white-after-effects-2026), [what survives an expression export](/blog/lottie-expressions-after-effects-export-what-survives) and [why a Lottie file is so big](/blog/why-is-my-lottie-file-so-big).

## 6. What else do forum threads suggest?

A search for this problem returned many Adobe Community threads. I could not open them, so the points below come from the search summary only and are unverified:

- Run After Effects as an administrator after closing every After Effects process.
- Another vendor's extension folder can block other panels from appearing; removing the conflicting folder from the CEP extensions folder is reported to help.
- Rolling back to an older After Effects release worked for one user. That is a last resort.
- A separate known bug is that closing one extension panel can blank another open panel.

Treat these as things to try after the four checks above, not as documented fixes.

## Quick checklist

| Check | What to look for |
|---|---|
| Menu path | Window > Extensions > bodymovin, not Effects or Scripts |
| Install | After Effects closed during install, then restarted |
| Folder | System or per-user CEP extensions folder, one level deep, no `#` in the path |
| PlayerDebugMode | Only for a manually copied folder; key number matches your CEP version |
| Duplicates | Remove the extra copy; the higher version loads first |
| Export fails | "Allow Scripts to Write Files and Access Network" is on |

If a client animation has to ship and Bodymovin will not cooperate, [Saga's motion graphics service](/services/motion-graphics) can export and test Lottie files for your site. You can also [contact Saga](/contact) with your After Effects version and the folder you installed into.

## Sources

- [lottie-web README (plugin installation, AE feature support), airbnb/lottie-web](https://github.com/airbnb/lottie-web): opened with a fetch tool; a plain HTTP check returned 403 for this GitHub URL.
- [CEP 12 HTML Extension Cookbook (extension folders, PlayerDebugMode, load order, AE version table), Adobe-CEP/CEP-Resources](https://github.com/Adobe-CEP/CEP-Resources/blob/master/CEP_12.x/Documentation/CEP%2012%20HTML%20Extension%20Cookbook.md): opened with a fetch tool; a plain HTTP check returned 403. The last 7K characters of this long page were not read.
- [CEP-Resources README (ZXP packaging and installer tools), Adobe-CEP](https://github.com/Adobe-CEP/CEP-Resources): opened with a fetch tool; a plain HTTP check returned 403.
- Adobe Community threads on Bodymovin and extension panels not showing: search summary only; not opened.
