---
title: "Back Up, Restore and Move Your World"
description: "Archive and download your Palworld world, restore it from a backup, move a world from another host, or start fresh."
---

Your Palworld world lives in the `0` folder in `Pal/Saved/SaveGames`. Everything on this page works with that folder.

<img src="/docs/palworld/panel/files-savegames-0.png" alt="The 0 folder in Pal/Saved/SaveGames" width="1170" height="132" loading="lazy" />

**Jump to:** [Archive and download](#archive-and-download-your-world) · [Restore](#restore-your-world) · [Move a world in](#move-a-world-onto-your-server) · [Start fresh](#start-a-fresh-world)

## Archive and download your world

1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and stop your server, so the world isn't being written while you copy it.
2. Open **Files** in the server menu and go to `Pal/Saved/SaveGames`.
3. Tick the box next to the `0` folder. **Move**, **Archive** and **Delete** appear at the bottom of the window. Click **Archive**.

   <img src="/docs/palworld/panel/files-select-actions.png" alt="The 0 folder selected, with Archive, Move and Delete" width="1186" height="346" loading="lazy" />

4. A file named `archive-` followed by the date appears next to the `0` folder. To save it to your computer, open its menu and choose **Download**.

   <img src="/docs/palworld/panel/files-archive-menu.png" alt="The archive's menu with Download" width="1170" height="443" loading="lazy" />

You can leave the archive on the server too. To bring that world back later, follow [Move a world onto your server](#move-a-world-onto-your-server).

## Restore your world

If your world is lost or damaged, there are three ways to get it back. Start with the first one that fits.

| What happened | Restore from |
|---|---|
| The world broke right after a game update | [The copy taken before the update](#restore-the-copy-taken-before-an-update) |
| Anything else: a crash, a griefer, a mistake | [An automatic backup](#restore-an-automatic-backup) |
| You froze the whole server with GameSwap | [A GameSwap freeze](#restore-a-gameswap-freeze) |

### Restore an automatic backup

Your server is backed up automatically. How often depends on how many backup slots you have. See [Server Settings (.evlbox.toml)](/docs/getting-started/nitro-panel/server-settings/) to change the schedule, or [Creating Backups](/docs/getting-started/nitro-panel/creating-backups/) to take one yourself before a big change.

1. Stop your server.
2. Open **Backups** in the server menu.

   <img src="/docs/palworld/panel/backups-list.png" alt="The Backups page" width="1170" height="250" loading="lazy" />

3. Open the menu next to the backup you want and choose **Restore**.

   <img src="/docs/palworld/panel/backups-restore-menu.png" alt="A backup's menu with Restore" width="1186" height="250" loading="lazy" />

4. Leave **Delete all files before restoring backup** unticked, then click **Restore**.

   <img src="/docs/palworld/panel/backups-restore-dialog.png" alt="The restore confirmation" width="632" height="326" loading="lazy" />

   :::caution
   Backups hold your world and settings, not the game itself. If you delete all files first, the server has no game files left to run.
   :::

5. Wait for the restore to finish, then start your server from the console.

### Restore the copy taken before an update

Each time a restart brings in a new Palworld version, your server copies your world before the new version opens it. The three newest copies are kept in the `evlbox-backups` folder, named with the date, time and old game build, for example `before-update-20261215-093000-build12345678.tar.gz`.

1. Stop your server.
2. In **Files**, open `Pal/Saved/SaveGames` and rename the `0` folder (for example to `0-broken`), so you still have it if you need it.
3. Open `evlbox-backups` and move the copy you want to the top folder of your server.
4. In the top folder, open the copy's menu and choose **Unarchive**. It unpacks into `Pal/Saved/SaveGames/0`.
5. Start the server.

### Restore a GameSwap freeze

A GameSwap freeze holds your **entire** server: game files, world, settings and mods, exactly as they were when you froze it. Restoring one puts all of that back. It's the right choice when you froze your server before switching games or before trying mods.

See [GameSwap: Restoring a frozen game](/docs/getting-started/nitro-panel/gameswap/#restoring-a-frozen-game) for the steps.

## Move a world onto your server

This moves a Palworld dedicated server world onto your EVLBOX server, whether it comes from another host, another EVLBOX server, or an archive you made earlier.

:::tip
Rather we did it for you? [Create a ticket](https://evlbox.com/help) and our support team will move your world.
:::

### 1. Get your world

You need the world's `0` folder from `Pal/Saved/SaveGames`, as a `.zip` or `.tar.gz` file.

- **From another EVLBOX server:** [archive and download](#archive-and-download-your-world) the `0` folder.
- **From another host:** download `Pal/Saved/SaveGames/0` with their file manager or SFTP, and zip it up.

### 2. Upload it

1. Stop your server.
2. In **Files**, go to `Pal/Saved/SaveGames`.
3. If there's already a `0` folder, archive it first if you want to keep it, then delete it.
4. Click **Upload** and pick your `.zip` or `.tar.gz` file.

   <img src="/docs/palworld/panel/files-upload.png" alt="The Upload button in Files" width="1170" height="72" loading="lazy" />

5. Open the file's menu and choose **Unarchive**. You should now have a `0` folder.

   :::note
   Check that `Pal/Saved/SaveGames/0` holds a folder with a long name made of letters and numbers. If your archive unpacked as `0/0/...` or as that long-named folder on its own, move things so the long-named folder sits directly inside `0`.
   :::

### 3. Point the server at your world

Palworld picks the world by the name of that long-named folder, so the server needs to know it.

1. Open `0`, then open the long-named folder inside it. Copy its name from the path at the top of the page.

   <img src="/docs/palworld/panel/files-world-folder.png" alt="The world folder's name in the path" width="1170" height="222" loading="lazy" />

2. Go to `Pal/Saved/Config/LinuxServer` and open `GameUserSettings.ini`. On a [Proton server](/docs/game-servers/palworld/install-mods/) the folder is `Pal/Saved/Config/WindowsServer` instead.

   <img src="/docs/palworld/panel/files-config-folder.png" alt="GameUserSettings.ini in the config folder" width="1170" height="987" loading="lazy" />

3. Find the line that starts with `DedicatedServerName=`. Replace everything after the `=` with the name you copied, then click **Save Content**.

   <img src="/docs/palworld/panel/files-gameusersettings.png" alt="DedicatedServerName in GameUserSettings.ini" width="1170" height="710" loading="lazy" />

4. Start your server, then join to check your world is there.

### Moving a single-player or co-op world

A world from single-player or co-op comes with a `WorldOption.sav` file inside the long-named folder. While it's there, Palworld ignores most of your [Game Config](/docs/game-servers/palworld/server-settings/) settings and uses the ones saved with the world. The console warns you when this happens. Delete `WorldOption.sav` if you want your Game Config settings to apply.

:::caution
In a co-op world, the host's character is stored differently from everyone else's, so the host usually can't load their character on a dedicated server. Fixing this needs a community save-editing tool, and those tools often break after a game update.
:::

## Start a fresh world

:::danger
Deleting the `0` folder can't be undone. [Archive it](#archive-and-download-your-world) first if there's any chance you'll want it back.
:::

1. Stop your server.
2. In **Files**, go to `Pal/Saved/SaveGames`.
3. Tick the box next to the `0` folder and click **Delete**, then confirm.
4. Start your server. Palworld creates a brand new world, and players make new characters when they join.

Your [Game Config](/docs/game-servers/palworld/server-settings/) settings aren't affected, so the new world uses the same settings.

:::tip
Want to keep your whole server as it is, not just the world, while you start over or try another game? Freeze it with [GameSwap](/docs/getting-started/nitro-panel/gameswap/) instead.
:::
