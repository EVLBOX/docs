---
title: "Switch Between Vanilla, TShock and tModLoader"
description: "Pick the right Terraria server type and switch between Vanilla, TShock and tModLoader with Change Egg or GameSwap, without losing your world."
---

Your Terraria server runs as one of three server types. You can switch between them whenever you like, in either direction, at no cost.

| Server type | Pick it for | Players join with |
|---|---|---|
| **Terraria (Vanilla)** | The standard game, and the newest Terraria version | Terraria |
| **Terraria (tModLoader)** | [Steam Workshop mods](/docs/game-servers/terraria/install-mods/), such as Calamity | tModLoader, free on Steam |
| **Terraria (TShock)** | [Admin tools](/docs/game-servers/terraria/tshock-setup/): accounts, groups, region protection, anti-cheat and plugins | Terraria |

To see which type you have now, open [Players & Map](/docs/game-servers/terraria/manage-players/). The line under the title shows the version, with `(TShock ...)` or `(tModLoader ...)` after it on those types.

## Two ways to switch

| | Change Egg | GameSwap |
|---|---|---|
| Where | **Settings** page | **GameSwap** page |
| Your current server | Its files are deleted | Frozen into a slot, or wiped. Your choice |
| Going back | Switch again and upload your world | Restore the frozen server exactly as it was |
| Your settings | Kept where both types have the setting | Start from the defaults |
| Limits | None | Needs a free slot to freeze, and has a wait between swaps |

**Use Change Egg** for a quick switch when you have your world downloaded.

**Use GameSwap** when you want a way back. A freeze keeps your whole server, with its world, mods and TShock accounts, so you can return to it if the new type doesn't work out.

:::danger[Your world does not come across by itself]
Both ways give you a freshly installed server with a new, empty world. To keep playing your world, download it before you switch and upload it afterwards. The steps are below.
:::

## Which worlds work on which server type

A Terraria world can be opened by the same Terraria version or a newer one, never an older one. The three server types aren't always on the same Terraria version: Vanilla gets each Terraria update first, and TShock and tModLoader follow when their teams catch up.

| Moving a world | Works? |
|---|---|
| TShock or tModLoader to Vanilla | Yes, but it's one-way. See below |
| Vanilla to TShock | Only when TShock is on the same Terraria version as your world, or newer |
| Vanilla or TShock to tModLoader | Only when tModLoader is on the same Terraria version as your world, or newer |
| tModLoader with mods to Vanilla or TShock | Blocks and items added by mods are missing |

:::caution[Moving to Vanilla can be one-way]
A Vanilla server upgrades an older world to its own version the first time it saves. After that, the world no longer opens on TShock or tModLoader until they catch up with that Terraria version. Keep the copy you downloaded before the switch if you might go back.
:::

### If the world is too new for the server

- **TShock** stops straight away. The console shows `File is from a later version of Terraria`.
- **tModLoader** shows no error. It stays on **Starting** and the console shows a numbered list of worlds. Don't type anything at that list, because some of its options delete worlds. Click **Kill** to stop the server.

Your world file isn't harmed either way. Switch back to the type the world came from, or [start a new world](/docs/game-servers/terraria/world-saves/#start-a-new-world).

:::tip
Not sure? Switch with GameSwap and choose **Freeze**. If your world doesn't load on the new type, restore the freeze and you're back where you started.
:::

## Before you switch: download your world

1. Stop your server, so the world is saved.
2. Open **Files** and go to `saves/Worlds`.

   <img src="/docs/terraria/panel/files-worlds.png" alt="World files in saves/Worlds" width="1170" height="222" loading="lazy" />

3. Download the file ending in `.wld` that has your world's name, for example `world.wld`. On a tModLoader server, download the `.twld` file with the same name too.

Depending on your server type, also download:

- **tModLoader:** `install.txt` and `enabled.json` from the `Mods` folder, and the `saves/ModConfigs` folder if you changed any mod settings.
- **TShock:** the `tshock-data` folder, which holds your accounts, groups and TShock settings. Tick it, click **Archive** and download the archive.

## Option 1: Change Egg

:::danger
Change Egg deletes every file on the server, including your worlds. [Download your world](#before-you-switch-download-your-world) first.
:::

1. Open **Settings** in the server menu.
2. Under **Change Egg**, pick the server type you want from the list and click **Apply**.

   <img src="/docs/terraria/panel/change-egg.png" alt="Change Egg on the Settings page with the three Terraria server types" width="581" height="303" loading="lazy" />

3. Read the warning, then click **Change Egg** to confirm. If the server is running, the button reads **Stop Server and Change**, and the panel stops the server first so the game can save.

   <img src="/docs/terraria/panel/change-egg-confirm.png" alt="The Change Egg confirmation" width="624" height="262" loading="lazy" />

4. Wait for the install to finish. The panel deletes the server's files and installs the new server type. Settings that both types have, such as your password, player limit and world name, are kept. Workshop Mod IDs, TShock settings and version settings start from their defaults.
5. [Put your world back](#put-your-world-back).

## Option 2: GameSwap

1. Open **GameSwap** in the server menu.
2. Pick **Terraria**, **Terraria (TShock)** or **Terraria (tModLoader)** from the catalog. Your current type is marked **RUNNING NOW**.

   <img src="/docs/terraria/panel/gameswap-terraria.png" alt="The three Terraria server types in the GameSwap catalog" width="1170" height="734" loading="lazy" />

3. Choose what happens to the server you have now:
   - **Freeze** stores the whole server in a freeze slot, so you can restore it later. Every server has one free slot.
   - **Wipe** erases it for good.
4. Confirm and start the swap. Your server is offline while it runs.
5. When it has finished, [put your world back](#put-your-world-back).

The new server starts with default settings, so set your password and player limit again in [Game Config](/docs/game-servers/terraria/server-settings/).

Slots, wait times and restoring are covered in the [GameSwap guide](/docs/getting-started/nitro-panel/gameswap/).

:::note
If a server type is greyed out in the catalog, your plan is below what it needs. tModLoader needs more memory and disk than the other two. [Contact support](https://evlbox.com/help) and we'll sort it out.
:::

## Put your world back

1. Leave the server stopped.
2. Open **Files** and go to `saves/Worlds`. Create the folders if they aren't there yet.
3. Upload your `.wld` file, and the `.twld` file if you're going from tModLoader to tModLoader.
4. Open **Game Config**, go to **World** and set **World Name** to the file's name without `.wld`. For `MyWorld.wld`, that's `MyWorld`.
5. Start the server.

If the name doesn't match a file, the server creates a new world with that name instead. See [Upload a Singleplayer World](/docs/game-servers/terraria/upload-singleplayer-world/) for more detail on names.

Then, for the type you switched to:

- **tModLoader:** add your mods. See [Install Mods](/docs/game-servers/terraria/install-mods/).
- **TShock:** claim admin with the setup code in the console. See [Set Up TShock](/docs/game-servers/terraria/tshock-setup/). If you saved an archive of `tshock-data` from before, stop the server, delete the new `tshock-data` folder, upload the archive to the top folder and choose **Unarchive** from its menu. Start the server and your accounts are back.

## Going back

**If you froze your old server with GameSwap,** open **GameSwap**, find it under **Frozen games** and click **Restore**. It comes back exactly as it was, with the world it had when you froze it. Progress made since then is in the server you're leaving, so download that world first if you want it.

**Otherwise,** switch again the same way and upload your world. Check the [table above](#which-worlds-work-on-which-server-type) first: a world played on a newer Terraria version won't open on an older one.
