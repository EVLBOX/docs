---
title: "Install Workshop Mods on your Terraria Server"
description: "Add Steam Workshop mods such as Calamity to a Terraria tModLoader server: paste the Workshop IDs or upload a mod pack, and the server downloads and updates them itself."
---

Terraria mods run on **tModLoader**. A tModLoader server downloads its mods from the Steam Workshop every time it starts, so you don't upload `.tmod` files. You only tell the server *which* mods you want.

:::note
Mods need the **Terraria (tModLoader)** server type. If your server is Vanilla or TShock, [switch it to tModLoader](/docs/game-servers/terraria/switch-server-type/) first.
:::

There are two ways to choose your mods. Use one or the other, not both.

| | Best for |
|---|---|
| [Paste the Workshop IDs](#option-1-paste-the-workshop-ids) | A handful of mods |
| [Upload a mod pack](#option-2-upload-a-mod-pack) | Big packs of 20 or more mods, or a set you already play in single-player |

## Option 1: Paste the Workshop IDs

1. Open the mod's page on the [Steam Workshop](https://steamcommunity.com/app/1281930/workshop/) and copy the number at the end of its web address. In `steamcommunity.com/sharedfiles/filedetails/?id=2619954303` the ID is `2619954303`.

   If you only see the mod inside the Steam app, right-click the page and choose **Copy Page URL**.

2. In the [Nitro Panel](https://nitro.evlbox.com), open **Game Config** and go to the **Mods** category.
3. Put the IDs into **Workshop Mod IDs**, separated by commas or spaces.

   <img src="/docs/terraria/panel/gameconfig-mods.png" alt="Workshop Mod IDs in the Mods category of Game Config" width="1170" height="280" loading="lazy" />

4. Click **Save and restart**.

The server downloads every mod in the list and turns them all on.

:::caution[Add the mods your mods need]
Many mods need other mods to work, such as a library mod. A mod's Workshop page lists these under **Required items**. Add their IDs too, or the server turns the mod off.
:::

To remove a mod, delete its ID from the list and restart.

## Option 2: Upload a mod pack

A mod pack is the reliable way to move a big set of mods, because the game writes the list for you, with every mod the others need.

1. Start tModLoader on your own PC and enable the mods you want on the server.
2. In the main menu open **Workshop**, then **Mod Packs**. Click **Save Enabled as New Mod Pack** and give it a name.
3. Click **Open Mod Pack Folder** and open the folder with that name. It holds `install.txt` (the Workshop IDs) and `enabled.json` (the mods to turn on).
4. In the Nitro Panel, check that **Workshop Mod IDs** in Game Config is empty. If it has IDs in it, they replace your mod pack.
5. Open **Files**, go to the `Mods` folder and upload both files. Keep the names `install.txt` and `enabled.json`.

   <img src="/docs/terraria/panel/files-mods.png" alt="install.txt and enabled.json in the Mods folder" width="1170" height="177" loading="lazy" />

6. Restart the server.

To change the pack later, save a new one in the game and upload the two files again.

## What happens when the server starts

The server reads your mod list, downloads each mod from the Workshop and then starts. The console prints a line for each mod, so you can watch it work.

<img src="/docs/terraria/panel/console-mods.png" alt="The console downloading Workshop mods as the server starts" width="802" height="975" loading="lazy" />

Mods are checked again on every start. When a mod is updated on the Workshop, restart your server to get the new version.

A big pack takes a few minutes to download and load. The server is ready when the console shows `Type 'help' for a list of commands`.

To check what loaded, open [Players & Map](/docs/game-servers/terraria/manage-players/). The line under the title shows how many mods are loaded. You can also type `modlist` in the console.

## How players join

Every player needs tModLoader, which is free on Steam for anyone who owns Terraria. A player who doesn't have your mods is offered them when they join. For a big pack, it's quicker if everyone subscribes to the same mods on the Workshop first. See [Join a tModLoader server](/docs/game-servers/terraria/connect-to-server/#join-a-tmodloader-server).

## Change a mod's settings

Mods that have settings keep them in `saves/ModConfigs`, one file per mod. The files appear after the mod has run once.

1. Stop the server.
2. Open **Files**, go to `saves/ModConfigs` and edit the mod's file.
3. Start the server.

## Give a modded server enough memory

Mods use memory. A plain tModLoader server uses about 1 GB. A pack of 27 mods built around Calamity used about 3.5 GB on our servers and about 2.5 GB of disk.

If the server stops while loading mods or players get disconnected, it may be out of memory. See [Change your Server RAM and CPU](/docs/billing/change-server-specs/).

## Troubleshooting

| Issue | Cause and fix |
|---|---|
| A mod fails to download | The console says which ID failed, and the server starts without it. Restart to try again. If it keeps failing, check the ID and that the mod is still on the Workshop. |
| A mod was turned off automatically | The console says which mod and why. It's almost always a missing mod that it needs. Add that mod's ID and restart. |
| Mods downloaded but none are on | You uploaded `install.txt` without `enabled.json`, or `enabled.json` lists different mods. Upload both files from the same mod pack. |
| I changed my mod pack but nothing changed | **Workshop Mod IDs** is filled in, so it replaced your `install.txt`. Empty it, upload your pack again and restart. |
| Players see a version mismatch for a mod | Restart the server so it updates the mod, then have players update theirs in tModLoader. |
| The world won't load | A world made with mods needs the same mods. If you removed a mod the world used, put it back. |
| The server stays on **Starting** after uploading a world, with a numbered list of worlds in the console | The world is from a newer Terraria version than tModLoader supports. Don't type at that list. Click **Kill**, then see [If the world is too new for the server](/docs/game-servers/terraria/switch-server-type/#if-the-world-is-too-new-for-the-server). |
| A mod does nothing on the server | Some mods only work in single-player or only change things on the player's side. Try without it. |

:::caution
Mods are third-party software. Before a big mod change, [download a copy of your world](/docs/game-servers/terraria/world-saves/#download-a-world).
:::
