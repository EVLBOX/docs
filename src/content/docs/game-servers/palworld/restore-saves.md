---
title: "How to Restore Saves"
description: "Get your Palworld world back from an automatic backup, the copy taken before a game update, or a GameSwap freeze."
---

If your world is lost or damaged, there are three ways to get it back. Start with the first one that fits.

| What happened | Restore from |
|---|---|
| The world broke right after a game update | [The copy taken before the update](#restore-the-copy-taken-before-an-update) |
| Anything else: a crash, a griefer, a mistake | [An automatic backup](#restore-an-automatic-backup) |
| You froze the whole server with GameSwap | [A GameSwap freeze](#restore-a-gameswap-freeze) |

## Restore an automatic backup

Your server is backed up automatically. How often depends on how many backup slots you have. See [Server Settings (.evlbox.toml)](/docs/getting-started/nitro-panel/server-settings/) to change the schedule, or [Creating Backups](/docs/getting-started/nitro-panel/creating-backups/) to take one yourself before a big change.

1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and stop your server.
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

## Restore the copy taken before an update

Each time a restart brings in a new Palworld version, your server copies your world before the new version opens it. The three newest copies are kept in the `evlbox-backups` folder, named with the date, time and old game build, for example `before-update-20261215-093000-build12345678.tar.gz`.

1. Stop your server.
2. In **Files**, open `Pal/Saved/SaveGames` and rename the `0` folder (for example to `0-broken`), so you still have it if you need it.
3. Open `evlbox-backups` and move the copy you want to the top folder of your server.
4. In the top folder, open the copy's menu and choose **Unarchive**. It unpacks into `Pal/Saved/SaveGames/0`.
5. Start the server.

## Restore a GameSwap freeze

A GameSwap freeze holds your **entire** server: game files, world, settings and mods, exactly as they were when you froze it. Restoring one puts all of that back. It's the right choice when you froze your server before switching games or before trying mods.

See [GameSwap: Restoring a frozen game](/docs/getting-started/nitro-panel/gameswap/#restoring-a-frozen-game) for the steps.
