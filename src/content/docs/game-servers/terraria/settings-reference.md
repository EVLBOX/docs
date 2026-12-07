---
title: "Terraria Server Settings Reference"
description: "What every Terraria setting on the Game Config page does, its default, and what to know before changing it. Covers Vanilla, tModLoader and TShock."
tableOfContents: false
---

This page explains each setting on the **Game Config** page in the Nitro Panel. The sections follow the same order as the panel. To learn how to use the page, see [Change your Terraria Server Settings](/docs/game-servers/terraria/server-settings/).

**Jump to:** [Server](#server) · [World](#world) · [Journey mode](#journey) · [TShock](#tshock) · [Mods](#mods) · [Updates](#hosting)

## Before you change anything

- **Changes apply when the server restarts.** Save on the Game Config page, then restart.
- **Some categories only show on some server types.** Journey mode is on Vanilla and tModLoader, TShock is on TShock, and Mods is on tModLoader.
- **World Size, Difficulty and World Seed only apply to a new world.** They don't change a world that already exists.
- **Exported files never contain the password.** The Server Password stays in the panel.

<div class="settings-ref">

<h2 id="server">Server</h2>

Who can join and what they see when they do.

| Setting | Default | What it does |
|---|---|---|
| Max Players | 8 | How many players can be on the server at the same time, from 1 to 255. Plans are sold by memory, so this is yours to set. |
| Server Password | Empty | Players must enter this password to join. Leave it empty for no password. Up to 32 characters, and any character is fine. |
| Message of the Day | Welcome to an EVLBOX Terraria server! | The message shown to players in chat when they join. Up to 128 characters. A TShock server doesn't use this setting. It shows the text in `tshock-data/motd.txt` instead, which you edit in **Files**. |
| Cheat Protection | Off | Turns on Terraria's extra cheat and spam protection. If honest players get kicked for odd reasons, turn it off. |

<h2 id="world">World</h2>

Which world runs. Size, difficulty and seed are only used when a new world is made.

| Setting | Default | What it does |
|---|---|---|
| World Name | world | The name of the world file the server loads, without `.wld`. If no world with that name exists, the server creates one. Changing it back loads the old world again. Letters, numbers, dashes and underscores only, up to 20 characters. |
| World Size | Medium | Small, Medium or Large. New worlds only. Large worlds take longer to create and use more memory. |
| Difficulty | Classic | Classic, Expert, Master or Journey. New worlds only. Players need a Journey character to join a Journey world, and can't bring a Journey character into the other three. |
| World Seed | Empty | The seed for a new world. Leave it empty for a random one. New worlds only. |
| NPC Stream | 60 | How often enemy positions are sent to players, from 0 to 60. Lower means less enemy skipping but more network traffic. Leave it at 60 unless enemies jump around for your players. |

<h2 id="journey">Journey mode</h2>

Who may use each Journey power. These only matter in a Journey world, and only show on Vanilla and tModLoader servers. On TShock, Journey powers follow TShock's group permissions instead.

Each power has three choices:

- **Everyone** (the default): every player can use the power.
- **Locked**: nobody can use it.
- **Host only (locked here)**: on a hosted server there is no host player, so this works the same as Locked.

| Setting | The power it controls |
|---|---|
| Journey: Freeze Time | Stopping the passage of time. |
| Journey: Set Time to Dawn | Skipping to dawn. |
| Journey: Set Time to Noon | Skipping to noon. |
| Journey: Set Time to Dusk | Skipping to dusk. |
| Journey: Set Time to Midnight | Skipping to midnight. |
| Journey: Time Speed | The time speed slider. |
| Journey: Godmode | Turning on godmode. |
| Journey: Placement Range | Building from further away. |
| Journey: Enemy Difficulty | The enemy difficulty slider. |
| Journey: Enemy Spawn Rate | The enemy spawn rate slider. |
| Journey: Freeze Biome Spread | Stopping the Corruption, Crimson and Hallow from spreading. |
| Journey: Wind Strength | Changing the wind. |
| Journey: Freeze Wind | Stopping the wind from changing. |
| Journey: Rain Strength | Changing the rain. |
| Journey: Freeze Rain | Stopping the rain from changing. |

The **Presets** button has **Game defaults**, which puts every power back to Everyone.

<h2 id="tshock">TShock</h2>

TShock's own rules. These only show on a TShock server. Any other option you add to `tshock-data/config.json` by hand is kept. See [Set Up TShock](/docs/game-servers/terraria/tshock-setup/).

| Setting | Default | What it does |
|---|---|---|
| Spawn Protection | Off | Stops players other than admins from building near the world spawn. |
| Spawn Protection Radius | 10 | The size of the protected area around spawn, in tiles. From 0 to 200. |
| PvP Mode | Players choose | **Players choose** lets each player turn PvP on or off. **Always on** forces PvP on. **Always on, no teams** forces PvP on and teams off. **Off** turns PvP off for everyone. |
| Require Login | Off | Makes players log in to a TShock account before they can play. |
| Whitelist | Off | Only lets in players listed in `tshock-data/whitelist.txt`. |
| Reserved Slots | 20 | Extra slots for players with the reserved-slot permission when the server is full. TShock adds these on top of Max Players. |
| Backup Interval (minutes) | 10 | How often TShock backs up the world while players are online. 0 turns its backups off. Up to 1440 (one day). See [TShock's own backups](/docs/game-servers/terraria/tshock-setup/#tshocks-own-backups). |
| Keep Backups For (minutes) | 240 | How long TShock keeps each backup. Up to 10080 (one week). |
| Disable Tombstones | Off | Stops tombstones from dropping when players die. |
| Disable Building | Off | Stops everyone except admins from placing or breaking blocks. |

<h2 id="mods">Mods</h2>

This category only shows on a tModLoader server. Mods are downloaded from the Steam Workshop at every start. Each mod's own settings are in `saves/ModConfigs`, which you edit in **Files**.

| Setting | Default | What it does |
|---|---|---|
| Workshop Mod IDs | Empty | The Steam Workshop IDs of the mods to install, separated by commas or spaces. When this is filled in, it replaces `Mods/install.txt` and the server turns on every mod in the list at each start. Leave it empty to upload a mod pack instead. See [Install Mods](/docs/game-servers/terraria/install-mods/). |

<h2 id="hosting">Updates</h2>

Which version gets installed. A change here is used the next time you reinstall the server from **Settings**, which keeps your worlds. See [Update your Server](/docs/game-servers/terraria/update-server/).

| Setting | Default | What it does |
|---|---|---|
| Terraria Version | latest | Vanilla servers. The Terraria version to install, for example `1.4.5.8`. Leave it on `latest` for the newest release. |
| tModLoader Version | latest | tModLoader servers. The tModLoader version to install, for example `v2026.09.3.1`. Leave it on `latest` for the newest release. |
| TShock Version | latest | TShock servers. The TShock version to install, for example `v6.2.1`. Leave it on `latest` for the newest release. |

</div>

:::tip
Looking for a setting that isn't here? Lines you add to `serverconfig.txt` by hand are kept. See [Settings that aren't on the page](/docs/game-servers/terraria/server-settings/#settings-that-arent-on-the-page).
:::
