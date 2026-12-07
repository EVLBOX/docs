---
title: "Manage Worlds and Backups on your Terraria Server"
description: "Download your Terraria world, start a new one, switch between worlds, and restore a world from a backup on your EVLBOX server."
---

Your Terraria worlds live in the `saves/Worlds` folder. Each world is a file ending in `.wld`. On a tModLoader server, each world also has a `.twld` file with the same name, which holds everything added by mods.

<img src="/docs/terraria/panel/files-worlds.png" alt="World files in saves/Worlds" width="1170" height="222" loading="lazy" />

The server runs the world named in **World Name**, in the **World** category of [Game Config](/docs/game-servers/terraria/server-settings/). The default is `world`, so a new server's world is `world.wld`.

**Jump to:** [Download](#download-a-world) · [New world](#start-a-new-world) · [Switch worlds](#switch-between-worlds) · [Restore](#restore-a-world) · [Delete](#delete-a-world)

To move a world onto your server, see [Upload a Singleplayer World](/docs/game-servers/terraria/upload-singleplayer-world/).

## When the world is saved

The server saves the world:

- every 10 minutes while at least one player is online,
- when the last player leaves,
- when you click **Stop** or **Restart**.

To save right now, click **Save world** on [Players & Map](/docs/game-servers/terraria/manage-players/#save-the-world), or type `save` in the console.

:::caution
**Kill** stops the server without saving. Anything since the last save is lost, so use **Stop** unless the server is stuck.
:::

## Download a world

1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and stop your server, so the file is complete.
2. Open **Files** and go to `saves/Worlds`.
3. Open the menu next to your world's `.wld` file and choose **Download**. On a tModLoader server, download the `.twld` file too.

You can play a downloaded world in single-player by putting it in [your game's worlds folder](/docs/game-servers/terraria/upload-singleplayer-world/#2-find-your-world-file).

## Start a new world

You don't need to delete anything to start over. Give the server a world name it hasn't seen and it creates that world.

1. Open **Game Config** and go to the **World** category.
2. Pick the **World Size** and **Difficulty** you want for the new world, and type a **World Seed** if you have one.
3. Change **World Name** to a new name, for example `world2`. Letters, numbers, dashes and underscores only.

   <img src="/docs/terraria/panel/gameconfig-world.png" alt="The World category of Game Config" width="1170" height="602" loading="lazy" />

4. Click **Save and restart**.

The server creates the new world. That takes about half a minute for a small world, a minute for a medium one and two minutes for a large one. Your old world stays in `saves/Worlds`, untouched.

:::note
Size, difficulty and seed are only used at the moment a world is created. To change them later, make another new world.
:::

## Switch between worlds

Your server can hold several worlds and run one at a time.

1. Open **Game Config** and go to the **World** category.
2. Set **World Name** to the name of the world you want, without `.wld`.
3. Click **Save and restart**.

To see which worlds you have, look in `saves/Worlds` or open the **World** list on the [map](/docs/game-servers/terraria/manage-players/#see-the-world-map).

## Restore a world

If your world is lost or damaged, there are a few places to get it back from. Start with the first one that fits.

| What happened | Restore from |
|---|---|
| Anything: a crash, a griefer, a mistake | [An automatic backup](#restore-an-automatic-backup) |
| The world broke right after you updated the server | [The copy taken before the update](#restore-the-copy-taken-before-an-update) |
| The world file is damaged and won't load | [The game's own `.bak` file](#restore-the-games-own-bak-file) |
| You froze the whole server with GameSwap | [A GameSwap freeze](#restore-a-gameswap-freeze) |

A TShock server also keeps its own short-term world backups. See [TShock's backups](/docs/game-servers/terraria/tshock-setup/#tshocks-own-backups).

### Restore an automatic backup

Your server is backed up automatically. How often depends on how many backup slots you have. See [Server Settings (.evlbox.toml)](/docs/getting-started/nitro-panel/server-settings/) to change the schedule, or [Creating Backups](/docs/getting-started/nitro-panel/creating-backups/) to take one yourself before a big change.

1. Stop your server.
2. Open **Backups** in the server menu.
3. Open the menu next to the backup you want and choose **Restore**.
4. Leave **Delete all files before restoring backup** unticked, then click **Restore**.
5. Wait for the restore to finish, then start your server.

### Restore the copy taken before an update

When your server starts on a new version of the server software, it first saves a copy of your worlds as they were. The three newest copies are kept in the `evlbox-backups` folder, named with the date and the old version.

See [Update your Server](/docs/game-servers/terraria/update-server/#a-copy-of-your-world-is-kept-before-every-update) for the steps.

### Restore the game's own .bak file

Each time Terraria saves, it keeps the previous save next to the world as `<name>.wld.bak`. If the world file is damaged, or you want to go back one save, use the `.bak`.

1. Stop your server.
2. In **Files**, go to `saves/Worlds`.
3. Rename the damaged `world.wld` to something else, for example `world-broken.wld`.
4. Rename `world.wld.bak` to `world.wld`.
5. Start the server.

On a tModLoader server, do the same with `world.twld` and `world.twld.bak`.

### Restore a GameSwap freeze

A GameSwap freeze holds your **entire** server: the game, your worlds, settings, mods and TShock data, exactly as they were when you froze it. Restoring one puts all of that back.

See [GameSwap: Restoring a frozen game](/docs/getting-started/nitro-panel/gameswap/#restoring-a-frozen-game) for the steps.

## Delete a world

:::danger
Deleting a world can't be undone. [Download it](#download-a-world) first if there's any chance you'll want it back.
:::

1. Stop your server.
2. In **Files**, go to `saves/Worlds`.
3. Tick the world's `.wld` file and its `.wld.bak` file, plus the `.twld` files on tModLoader. Click **Delete** and confirm.

If you delete the world named in **World Name**, the server creates a new world with that name at the next start.

## What a reinstall keeps

**Reinstall Server** on the **Settings** page installs the server software again. It keeps your worlds, your settings, your mods and your TShock data.

[Switching server type](/docs/game-servers/terraria/switch-server-type/) is different. It replaces the whole server, so download your world first.
