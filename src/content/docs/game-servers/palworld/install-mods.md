---
title: "How to Install Mods"
description: "Switch your Palworld server to the Proton egg to run UE4SS mods, and where to upload Lua and .pak mods once you have."
---

Palworld mods are built for the **Windows** dedicated server, because the mod framework the community uses — **UE4SS** — only exists for Windows. The standard Linux server can't load them at all.

To run mods, switch your server to the **Palworld Proton** egg. That runs the Windows build of the dedicated server on our Linux hardware through a compatibility layer called Proton. Same game, same saves, same performance profile — it just gains the ability to load Windows mods.

| Egg | Use it for |
|---|---|
| **Palworld Linux** | The vanilla experience. Simpler, and what we recommend if you don't want mods |
| **Palworld Proton** | Mods. Required for anything using UE4SS |

## 1. Change the egg

1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and open **Settings** in the sidebar.
2. Under **Change Egg**, pick **Palworld Proton** from the dropdown.
3. Leave the option to delete files **off**, then confirm. If the server is running, the panel stops it first.


![Change Egg dialog in the Nitro Panel with Palworld Proton selected](/docs/palworld/change_egg.png)

Swapping back is the same process: choose **Palworld Linux**.

:::caution
Changing the egg reinstalls the server files. Your world in `Pal/Saved/SaveGames/` is kept, and so are your [Game Config](/docs/game-servers/palworld/server-settings/) settings. If you tick the option to delete files, your world is deleted too, so take a [backup](/docs/getting-started/nitro-panel/creating-backups/) first if you're unsure.
:::

4. Open **Game Config**, go to the **Updates & saves** tab, and check that **Mod Loader (UE4SS)** is on. It's on by default, and it installs the mod framework for you.
5. Start the server.

## 2. Upload your mods

Stop the server, open the **Files** tab, and put the mod in the folder that matches its type:

| Mod type | Where it goes |
|---|---|
| Lua mods | `Pal/Binaries/Win64/ue4ss/Mods/` |
| Blueprint / `.pak` mods | `Pal/Content/Paks/LogicMods/` |

Restart the server after adding a mod.

Many mods come with both a `Mods` folder and a `LogicMods` folder. Put the contents of each in the matching folder above.

:::note
The folders already in `Pal/Binaries/Win64/ue4ss/Mods/` are UE4SS's own mods, not something you need to remove. Leave them alone, especially `BPModLoaderMod`, which is what loads `.pak` mods. The file `mods.txt` in that folder lists which mods are switched on.
:::

:::caution[Had mods before December 2026?]
The mod loader was updated and its mod folder moved. If your Lua mods are in the old `Pal/Binaries/Win64/Mods/` folder, reinstall the server from **Settings** (your world is kept), then move them into `Pal/Binaries/Win64/ue4ss/Mods/`.
:::

## 3. Confirm the mod loaded

Mod output appears in the panel **Console** prefixed with `[Lua]`. That's also where a mod's own errors show up, so watch it as the server starts.

Palworld's dedicated server is unusually quiet on its own, so we add our own status lines. Once you see this, the server is genuinely joinable:

```
[EVLBOX] Server is up and accepting connections.
```

## Snapshotting your server with GameSwap

**GameSwap is a separate tool from Change Egg** — it doesn't change your egg, and you don't need it to run mods. What it does is take a complete snapshot of your current Palworld server: the entire filesystem, including saves, configs, mods and any file you've edited, frozen into a slot you can restore later exactly as you left it.

That's broader than a backup, which only captures your save data. It's worth doing if you want a known-good copy of your server preserved before you start experimenting with mods.

See [GameSwap](/docs/getting-started/nitro-panel/gameswap) for the full walkthrough.

:::tip
Name your freeze something like `palworld-vanilla-july2026` so it's easy to pick out later.
:::

## Before you install a mod

- **Mods are third-party software and aren't covered by support.** If a mod breaks your server, the fix is to remove it.
- **Back up your save first.**
- **Check the mod is still maintained.** Palworld updates regularly break mods that hook into the game. A mod that hasn't been updated in a year will usually load, print a cheerful startup message, and then quietly do nothing.
- To rule a mod out as the cause of a problem, turn **Mod Loader (UE4SS)** off in Game Config and reinstall the server. That gives you a clean, unmodded server, and your mods stay on disk for later.

## Proton-only settings

These three settings are on the **Updates & saves** tab of Game Config, and only exist on the Proton egg.

| Setting | Default | What it does |
|---|---|---|
| **Mod Loader (UE4SS)** | On | Installs the mod framework. Turn off and reinstall for a clean unmodded server |
| **Console Log Output** | On | Runs the game's console build so its log reaches your panel console. Leave on unless the server misbehaves |
| **Show Player Joins/Leaves** | On | Reports joins and leaves in the console every 30 seconds |

Everything else is configured the same way as on the Linux egg. See [How to Change Server Settings](/docs/game-servers/palworld/server-settings/). Game Config rebuilds `Pal/Saved/Config/WindowsServer/PalWorldSettings.ini` on every start, so hand edits are replaced unless you switch to [manual mode](/docs/game-servers/palworld/server-settings/#editing-palworldsettingsini-by-hand).

## Chat logging

Palworld gives servers no way to report in-game chat — neither RCON nor its web API exposes it. That's a limitation of the game and applies to every Palworld host.

The only way to capture chat is a mod that reads it from inside the game, which means it only works on the Proton egg. If you install one, its chat output shows up in your panel console automatically with no configuration on our side, and some can forward chat to Discord. Chat mods hook deep into the game and are the first thing to break after a Palworld update, so treat chat logging as a nice-to-have.

## Removing a mod

1. Stop the server.
2. Delete the mod's files from `Pal/Binaries/Win64/ue4ss/Mods/` or `Pal/Content/Paks/LogicMods/`.
3. Start the server and watch the console.

## Troubleshooting

| Issue | Cause and fix |
|---|---|
| Mod loads but does nothing | Almost always an outdated mod. Check the console for `[Lua]` errors after startup |
| Server won't start after adding a mod | Remove the mod's files and restart. If you're not sure which mod, turn **Mod Loader (UE4SS)** off and reinstall |
| Server won't start after a game update | Turn **Console Log Output** off and restart. Mods often need an update from their authors after a game update, too |
| `.pak` mod never loads | `BPModLoaderMod` is missing from `Pal/Binaries/Win64/ue4ss/Mods/`. Reinstall with **Mod Loader (UE4SS)** on |
| Lua mods stopped loading after a reinstall | They're in the old `Pal/Binaries/Win64/Mods/` folder. Move them to `Pal/Binaries/Win64/ue4ss/Mods/` |
| Console looks empty | Normal for Palworld. As long as you see `[EVLBOX] Server is up`, the server is running. Type `players` to check who is online |
| Settings not applying | Change them in **Game Config**, not in the `.ini` file, then restart |
| Lost world after switching eggs | Restore a backup from `Pal/Saved/SaveGames/`, or a GameSwap freeze if you took one |

---

Questions? Reach out on the [support Discord](https://discord.com/invite/rWF4hJhbaM) or [create a ticket](https://evlbox.com/help).
