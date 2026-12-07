---
title: "Upload a Singleplayer World to your Terraria Server"
description: "Move a Terraria world from single-player, or from another host, onto your EVLBOX server: find the .wld file, upload it and point the server at it."
---

You can keep playing a single-player world on your server with friends. A Terraria world is one file ending in `.wld`. Upload it, tell the server its name, and start.

Players keep their characters. Characters are saved on each player's own computer, so everyone joins with the character, items and progress they already have.

:::tip
Rather we did it for you? [Create a ticket](https://evlbox.com/help) and our support team will move your world.
:::

## 1. Check your server type

| Your world is from | Use this server type |
|---|---|
| Terraria | **Terraria (Vanilla)** |
| tModLoader | **Terraria (tModLoader)**, with the [same mods](/docs/game-servers/terraria/install-mods/) the world uses |

A world from the newest Terraria version may be too new for a TShock or tModLoader server until they catch up. See [Which worlds work on which server type](/docs/game-servers/terraria/switch-server-type/#which-worlds-work-on-which-server-type).

## 2. Find your world file

First, make sure the world is saved on your computer and not only in Steam Cloud. In Terraria, click **Single Player**, pick a character, and look at your world in the list. If its cloud button is lit, click it to move the world off the cloud.

Then open the worlds folder:

| System | Terraria | tModLoader |
|---|---|---|
| Windows | `Documents\My Games\Terraria\Worlds` | `Documents\My Games\Terraria\tModLoader\Worlds` |
| macOS | `~/Library/Application Support/Terraria/Worlds` | `~/Library/Application Support/Terraria/tModLoader/Worlds` |
| Linux | `~/.local/share/Terraria/Worlds` | `~/.local/share/Terraria/tModLoader/Worlds` |

Each world is a file named after the world, ending in `.wld`. Spaces in the world's name are underscores in the file name, so "My World" is `My_World.wld`.

- **Terraria:** you need the `.wld` file.
- **tModLoader:** you need the `.wld` file and the `.twld` file with the same name. The `.twld` holds everything added by mods.

You don't need the `.bak` files. Those are the game's own backup copies.

## 3. Check the file name

The server finds your world by its file name, and the name can only use **letters, numbers, dashes and underscores**, up to **20 characters**.

If your file name is longer or has other characters in it, rename it before you upload. For example, rename `Our_Really_Big_Mega_Base_World.wld` to `MegaBase.wld`. On tModLoader, give the `.twld` file the same new name.

Renaming the file doesn't change the world's name in the game.

## 4. Upload it

1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and stop your server.
2. Open **Files** and go to `saves/Worlds`.
3. Click **Upload** and pick your `.wld` file, and the `.twld` file on tModLoader.

   <img src="/docs/terraria/panel/files-upload.png" alt="The Upload button in Files, in saves/Worlds" width="1170" height="72" loading="lazy" />

The world the server made for itself, `world.wld`, can stay there. It isn't used once you change the world name in the next step.

## 5. Point the server at your world

1. Open **Game Config** and go to the **World** category.
2. Set **World Name** to your file's name without `.wld`. For `My_World.wld`, type `My_World`. Capital letters matter.

   <img src="/docs/terraria/panel/gameconfig-world.png" alt="World Name in the World category of Game Config" width="1170" height="602" loading="lazy" />

3. Click **Save changes** and start the server.

:::caution
If the name doesn't match a file exactly, the server doesn't show an error. It creates a brand new world with that name instead. If you join and find an empty world, check the name.
:::

## 6. Check it worked

Watch the console while the server starts. It should say `Loading world`. If it says `Creating world`, the name didn't match and the server is making a new world. Your uploaded file is still there, so stop the server and fix **World Name**.

Open [Players & Map](/docs/game-servers/terraria/manage-players/#see-the-world-map), go to **Map** and click **Load the map**. You should see your world, with your base and your town NPCs.

Then [join your server](/docs/game-servers/terraria/connect-to-server/).

## Good to know

- **World Size, Difficulty and World Seed don't apply.** Those settings are only used when the server creates a world. Your uploaded world keeps its own size and difficulty.
- **Journey worlds need Journey characters.** That's a Terraria rule: a Journey character can only join a Journey world, and other characters can't join one.
- **Moving a world from another host** works the same way. Download the `.wld` file from their file manager and follow the steps from [step 3](#3-check-the-file-name).
- **To take a world back to single-player,** [download it](/docs/game-servers/terraria/world-saves/#download-a-world) and put it in the worlds folder from step 2.

## Troubleshooting

| Issue | Cause and fix |
|---|---|
| I joined and the world is new and empty | **World Name** doesn't match the file name. Check spelling and capital letters, and leave off `.wld`. |
| The server stops with `File is from a later version of Terraria`, or stays on **Starting** | The world is from a newer Terraria version than your server type can open. See [If the world is too new for the server](/docs/game-servers/terraria/switch-server-type/#if-the-world-is-too-new-for-the-server). |
| Game Config won't accept the World Name | The name has a space or another character that isn't allowed, or is over 20 characters. Rename the file so its name fits, and set **World Name** to match. |
| Modded blocks and items are missing | The `.twld` file is missing or has a different name from the `.wld`, or the server doesn't have the world's mods. |
| "You are not using the same version as this server" | See [Update your Server](/docs/game-servers/terraria/update-server/#players-get-a-version-mismatch). |
