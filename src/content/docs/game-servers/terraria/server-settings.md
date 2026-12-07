---
title: "Change your Terraria Server Settings"
description: "Change your Terraria server's password, player limit, world, Journey powers and TShock rules with Game Config in the Nitro Panel."
---

Your server's settings (password, player limit, message of the day, which world runs, Journey powers, TShock rules and more) are changed from the **Game Config** page in the Nitro Panel. You don't need to edit `serverconfig.txt` yourself.

For what each setting does and its default, see the [Terraria Server Settings Reference](/docs/game-servers/terraria/settings-reference/).

## Change a setting

1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and open your Terraria server.
2. Click **Game Config** in the server menu.

   <img src="/docs/terraria/panel/gameconfig-overview.png" alt="The Game Config page for a Terraria server" width="1440" height="900" loading="lazy" />

3. Pick a category from the tabs across the top, or type in the search box to find a setting by name. **Only what I changed** shows just the settings you've moved away from the defaults.

   The categories depend on your [server type](/docs/game-servers/terraria/switch-server-type/):

   | Category | What's in it | Server types |
   |---|---|---|
   | **Server** | Max players, password, message of the day, cheat protection | All |
   | **World** | Which world runs, and the size, difficulty and seed for a new world | All |
   | **Journey mode** | Who may use each Journey power | Vanilla, tModLoader |
   | **TShock** | Spawn protection, PvP, logins, whitelist, backups | TShock |
   | **Mods** | Workshop Mod IDs | tModLoader |
   | **Updates** | Which version gets installed | All |

4. Change the value. A changed setting is marked **Unsaved** and shows its default underneath. Click **Reset** to put it back to the default.
5. A bar appears at the bottom of the page listing your unsaved changes. Click **Review changes** to check them, or **Discard** to throw them away.

   <img src="/docs/terraria/panel/gameconfig-save.png" alt="The save bar at the bottom of Game Config" width="1170" height="390" loading="lazy" />

6. If the server is stopped, click **Save changes**. They apply when you next start it.

   If the server is running, click **Save and restart** to apply them now, or **Save** to apply them at the next restart. After **Save**, a **Restart needed to apply saved settings** reminder stays on the page until you restart.

:::note
Settings are written to the server when it starts, so a saved change does nothing until the server restarts. The console confirms with `[EVLBOX] Settings applied.`
:::

The same settings are on the **Startup** page too. Game Config and Startup change the same values, so use whichever you like.

## Settings that only apply to a new world

**World Size**, **Difficulty** and **World Seed** are only used when the server creates a world. Changing them does nothing to a world that already exists.

To make a new world with different values, set them, then change **World Name** to a name you haven't used. See [Start a new world](/docs/game-servers/terraria/world-saves/#start-a-new-world).

## Version settings need a reinstall

The settings in the **Updates** category choose which version gets installed. A restart doesn't change the version. Save the change, then open **Settings** and click **Reinstall Server**. Your worlds are kept. See [Update your Server](/docs/game-servers/terraria/update-server/).

## Put Journey or TShock settings back to defaults

On a Vanilla or tModLoader server, click **Presets**, then **Game defaults** to put every Journey power back to its default. On a TShock server, the same button puts the TShock category back to TShock's defaults.

A preset never touches your password, world, mods or version. It shows up as unsaved changes, so you can check it before you save.

To keep your own setup as a preset, click **Save mine**. Your own presets are kept in this browser only, so use **Export** (below) to keep a copy for good.

## Move settings between servers

To copy your settings to another server, or keep a copy for later:

<img src="/docs/terraria/panel/gameconfig-import-export.png" alt="Import and Export, with the Export panel open" width="1170" height="436" loading="lazy" />

- **Export** gives you your settings as a `serverconfig.txt`. Click **Download file**, or **Copy to clipboard**.
- **Import** takes the contents of a `serverconfig.txt` from another server or host. Paste the file's text into the box and click **Stage these settings**. Every setting Game Config recognises shows up as an unsaved change, so you can check it with **Review changes** before you save. Lines it doesn't recognise, and values that aren't allowed, are skipped.

The file covers max players, the message of the day, cheat protection, the world settings and the Journey powers. It doesn't cover TShock settings, Workshop Mod IDs or versions.

The password is never included in an exported file, and a password in an imported file is ignored.

## Settings that aren't on the page

Game Config writes its settings into `serverconfig.txt` every time the server starts. Any other line you add to that file by hand is kept, so you can still set things Game Config doesn't have. Edit the file in **Files** while the server is stopped.

:::caution
Don't add a `language` line to `serverconfig.txt`. The panel watches for the server's English "ready" message, so with another language the server stays on **Starting**.
:::

Some settings live in their own files. Edit these in **Files**:

- **tModLoader mod settings** are in `saves/ModConfigs`. See [Install Mods](/docs/game-servers/terraria/install-mods/).
- **TShock accounts, groups, the welcome message, the whitelist and plugin settings** are in the `tshock-data` folder. Game Config sets the TShock options on its page in `tshock-data/config.json` at every start and keeps every other option in that file. See [Set Up TShock](/docs/game-servers/terraria/tshock-setup/).

## If a setting doesn't take effect

- **Restart the server.** Saved settings only apply when the server starts.
- **Was it a world setting?** Size, difficulty and seed only apply to a new world.
- **Was it a version?** Versions apply at the next reinstall.
- **Did you change it with a console command?** A password or message of the day set with a [console command](/docs/game-servers/terraria/admin-commands/) lasts until the next restart, when the Game Config value is used again.
