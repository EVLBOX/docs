---
title: "Update your Terraria Server"
description: "Update a Terraria, tModLoader or TShock server to the newest version, fix a version mismatch, pin a version, and restore the copy of your world taken before an update."
---

A Terraria server stays on the version it was installed with until you update it. Restarting doesn't update the server software. To update, reinstall the server, which keeps your worlds.

Workshop mods on a tModLoader server are different: those [update at every start](/docs/game-servers/terraria/install-mods/#what-happens-when-the-server-starts).

## Update to the newest version

1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and stop your server.
2. Open **Settings** in the server menu.
3. Under **Reinstall Server**, click **Reinstall Server** and confirm.

   <img src="/docs/terraria/panel/settings-reinstall.png" alt="Reinstall Server on the Settings page" width="581" height="225" loading="lazy" />

4. Wait for the install to finish, then start the server.

A reinstall replaces the server software only. Your worlds, settings, mods, bans and TShock accounts are kept. On a TShock server, [plugins](/docs/game-servers/terraria/tshock-setup/#plugins) are the exception and need uploading again.

To check the version afterwards, open [Players & Map](/docs/game-servers/terraria/manage-players/). The line under the title shows it, for example `Terraria 1.4.5.8 (TShock 6.2.1.0)`.

## Which Terraria version each server type runs

| Server type | Version |
|---|---|
| **Vanilla** | The newest Terraria release |
| **tModLoader** | The newest tModLoader, which can be on an older Terraria version |
| **TShock** | The newest TShock, which can be on an older Terraria version |

tModLoader and TShock are made by their own teams. After a Terraria update they need time to catch up, so for a while they run the Terraria version from before the update.

## Players get a version mismatch

Terraria only lets players join a server on exactly the same version as their game. Otherwise they see "You are not using the same version as this server".

**On a Vanilla server,** this happens after a Terraria update. Steam updates everyone's game, and the server is still on the old version. A restart doesn't fix it. [Update the server](#update-to-the-newest-version).

**On a tModLoader server,** players join with tModLoader, which has its own version. If tModLoader updated, update the server and have players update tModLoader in Steam.

**On a TShock server,** players join with Terraria, which Steam updates right away. If your server is already on the newest TShock, players on the new Terraria version can't join until the TShock team releases an update. You can wait for that, or [switch to Vanilla](/docs/game-servers/terraria/switch-server-type/) in the meantime.

**If a player's game is older than the server,** they need to update Terraria.

## Stay on a specific version

To keep your server on one version, for example so a mod pack keeps working:

1. Open **Game Config** and go to the **Updates** category.

   <img src="/docs/terraria/panel/gameconfig-updates.png" alt="The Updates category of Game Config" width="1170" height="221" loading="lazy" />

2. Type the version you want in place of `latest`:

   | Server type | Setting | Example |
   |---|---|---|
   | Vanilla | Terraria Version | `1.4.5.8` |
   | tModLoader | tModLoader Version | `v2026.09.3.1` |
   | TShock | TShock Version | `v6.2.1` |

3. Save, then [reinstall the server](#update-to-the-newest-version). The version only changes at a reinstall, not at a restart.

Put it back to `latest` and reinstall when you want the newest version again.

:::caution
If you type a version that doesn't exist, the install warns about it in the console and installs the newest version instead. Check the version on Players & Map after the reinstall.
:::

## A copy of your world is kept before every update

The first time your server starts on a new version, it saves a copy of your worlds **before** the new version opens them. The console tells you when this happens:

```
[EVLBOX] The server software changed (...). A copy of your world is in evlbox-backups/before-update-20261207-010049-vanilla-1458.tar.gz
```

These copies are in the `evlbox-backups` folder in **Files**. The file name has the date, the time, the server type and the version the world was last run on. On Vanilla the version is written without dots, so `1458` is Terraria `1.4.5.8`. On a TShock server the copy includes your TShock accounts and settings too.

The three newest copies are kept.

### Go back to a copy

A world opened by a newer Terraria version can't be opened by an older one. So if an update breaks something and you want to go back to the old version, you need the copy from before the update.

1. In **Files**, open `evlbox-backups` and download the copy to your computer. Only three copies are kept, so this makes sure you don't lose it.
2. Stop your server.
3. To go back to the old version, [set the version](#stay-on-a-specific-version) to the one in the copy's file name and reinstall the server.
4. In `evlbox-backups`, open the copy's menu and choose **Unarchive**. This creates a `saves` folder inside `evlbox-backups`, and a `tshock-data` folder on TShock.
5. Open `evlbox-backups/saves/Worlds` and move your world's `.wld` file into `saves/Worlds`, replacing the one that's there. On tModLoader, move the `.twld` file too.
6. On TShock, if you also want your accounts and bans as they were, move `tshock.sqlite` from `evlbox-backups/tshock-data` into `tshock-data`.
7. Delete the unpacked `saves` and `tshock-data` folders from `evlbox-backups`.
8. Start the server.
