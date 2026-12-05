---
title: "How to Change Server Settings"
description: "Change your Palworld server's settings with Game Config in the Nitro Panel: categories, search, presets, saving and moving settings between servers."
---

Everything in your server's `PalWorldSettings.ini` (rates, death penalty, PvP, base limits, passwords and more) is changed from the **Game Config** page in the Nitro Panel. You don't need to edit the file yourself.

For what each setting does and its default, see the [Palworld Server Settings Reference](/docs/game-servers/palworld/settings-reference/).

## Change a setting

1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and open your Palworld server.
2. Click **Game Config** in the server menu.

   <img src="/docs/palworld/panel/gameconfig-overview.png" alt="The Game Config page for a Palworld server" width="1440" height="900" loading="lazy" />

3. Pick a category from the tabs across the top, such as **World** or **Pals**, or type in the search box to find a setting by name. **Only what I changed** shows just the settings you've moved away from the defaults.

   Each category has a **What do these settings do?** link to the [settings reference](/docs/game-servers/palworld/settings-reference/).
4. Change the value. Rates use a slider, on/off settings use a switch, and settings with a fixed list of choices use a dropdown. A changed setting is marked **Unsaved** and shows its default underneath. Click **Reset** to put it back to the default.
5. A bar appears at the bottom of the page listing your unsaved changes. Click **Review changes** to check them, or **Discard** to throw them away.

   <img src="/docs/palworld/panel/gameconfig-save.png" alt="The save bar at the bottom of Game Config" width="1186" height="327" loading="lazy" />

6. If the server is stopped, click **Save changes**. They apply when you next start it.

   If the server is running, click **Save and restart** to apply them now, or **Save** to apply them at the next restart. After **Save**, a **Restart needed to apply saved settings** reminder stays on the page until you restart.

:::note
Palworld only reads its settings when it starts, so a saved change does nothing until the server restarts.
:::

## Start from a preset

Click **Presets** at the top of the page to load a set of settings in one click:

| Preset | What it changes |
|---|---|
| **Game defaults** | Puts every gameplay setting back to Palworld's defaults. |
| **Relaxed co-op** | Double EXP and gathering, easier catching, slower hunger, and nothing dropped on death. |
| **Hard** | Half EXP, harder catching, less from gathering, everything dropped on death, and players take more damage. |
| **Hardcore** | Everything dropped on death, no respawning, and Pals that die are lost. |

A preset only touches gameplay settings. Your server name, passwords and update options stay as they are. A preset shows up as unsaved changes, so you can adjust it before saving.

To keep your own setup as a preset, click **Save mine**. Your own presets are kept in this browser only, so use **Export** (below) to keep a copy for good.

## Move settings between servers

<img src="/docs/palworld/panel/gameconfig-import-export.png" alt="Import and Export, with the Export panel open" width="1170" height="436" loading="lazy" />

To copy your settings to another server, or keep a copy for later:

- **Export** gives you your settings as a `PalWorldSettings.ini`. Click **Download file**, or **Copy to clipboard**.
- **Import** takes the contents of a `PalWorldSettings.ini` from another server. Paste the file's text into the box and click **Stage these settings**. Every setting Game Config recognises shows up as an unsaved change, so you can check it with **Review changes** before you save.

Passwords are never included in an exported file, and any passwords in an imported file are ignored.

## Editing PalWorldSettings.ini by hand

Game Config rebuilds `PalWorldSettings.ini` every time the server starts. Any setting it manages is written from the panel, so hand edits to that setting are replaced on the next start. Make your changes on the Game Config page instead.

## If a setting doesn't take effect

- **Restart the server.** Saved settings only apply when the server starts.
- **Check the console** while the server starts. If a value can't be used, the console says which setting and why.
- **Worlds moved from single-player or co-op** may have a `WorldOption.sav` file in the save folder. While it exists, Palworld ignores most gameplay settings and the console warns you about it. Delete or rename that file in **Files**, then restart.

:::caution
Settings apply to your existing world. To start a fresh world with your new settings, see [How to Delete and Archive Save Data](/docs/game-servers/palworld/delete-and-archive-saves/).
:::
