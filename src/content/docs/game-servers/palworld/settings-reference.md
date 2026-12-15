---
title: "Palworld Server Settings Reference"
description: "What every Palworld setting on the Game Config page does, its default, and what to know before changing it."
tableOfContents: false
---

This page explains each setting on the **Game Config** page in the Nitro Panel. The sections follow the same order as the panel.

**Jump to:** [Server](#server) · [Chat & voice](#chat) · [World](#world) · [Pals](#pals) · [Players](#players) · [Death & PvP](#death) · [Items & gathering](#items) · [Bases & guilds](#bases) · [Updates & saves](#hosting) · [Advanced](#advanced)

## Before you change anything

- **Changes apply when the server restarts.** Save on the Game Config page, then restart from the console.
- **The panel rebuilds `PalWorldSettings.ini` every time the server starts**, so hand edits to the file are replaced. Change settings on the Game Config page instead, or switch to [manual mode](/docs/game-servers/palworld/server-settings/#editing-palworldsettingsini-by-hand) if you'd rather edit the file yourself.
- **Exported files never contain passwords.** The Server Password and Admin Password stay in the panel.
- **Rates are multipliers.** `1` is the game's normal value. `2` doubles it and `0.5` halves it. Each setting below says which way "higher" goes.

:::caution[Settings not taking effect?]
If your world came from single-player or co-op, its save folder may have a `WorldOption.sav` file. While that file is there, the game ignores most gameplay settings and uses the ones saved with the world. The server console tells you when this happens. Contact support if you need help removing it.
:::

<div class="settings-ref">

<h2 id="server">Server</h2>

Your server's name, who can join, and how it shows up in the server list.

| Setting | Default | What it does |
|---|---|---|
| Server Name | EVLBOX Palworld Server | The name shown in the server list. Up to 64 characters. |
| Server Description | Hosted by EVLBOX | The description shown in the server list. Up to 128 characters. |
| Max Players | 32 | How many players can be online at once, from 1 to 32. |
| Server Password | Empty | Players must enter this password to join. Leave it empty for no password. Letters, numbers, `-` and `_` only. |
| Admin Password | Empty | Password for admin commands in game. If you leave it empty, the server creates a random one and saves it in the file `.evlbox-admin-password`. Anyone who has this password can run admin commands, so use a strong one. |
| Community Server (Public Lobby) | Off | Lists your server on the in-game community server list. **Xbox and PS5 players need this turned on**, because consoles can't join by IP address. |
| Crossplay Platforms | Everyone | Which platforms can join: everyone, PC (Steam, Epic and Mac), Xbox and PS5, or a single platform. Console players also need **Community Server** turned on. |
| Server Region | NA | The region label shown for your server. |
| Public IP | Empty | Read-only. Your server's address is filled in automatically. |
| Use Authentication | True | Server authentication. Leave this on. |
| Ban List URL | Official list | The address of the ban list the server enforces. The default is Pocketpair's official ban list. |
| Allow Players With Mods | True | Lets players who have mods turned on join the server. |

<h2 id="chat">Chat & voice</h2>

Chat limits, join messages and proximity voice chat.

| Setting | Default | What it does |
|---|---|---|
| Show Player List | False | Shows the list of online players in the in-game ESC menu. |
| Show Join/Leave Messages | True | Shows a message in game when a player joins or leaves. |
| Chat Messages Per Minute | 30 | The most chat messages one player can send per minute. Lower it to stop spam. |
| Voice Chat | False | Turns in-game proximity voice chat on. |
| Voice Chat Full Volume Distance | 3000 | Players within this distance (in cm, so 3000 is 30 m) hear each other at full volume. |
| Voice Chat Silent Distance | 15000 | Beyond this distance (in cm, so 15000 is 150 m) players can't hear each other. Keep it larger than the full-volume distance. |

<h2 id="world">World</h2>

Time, progression speed and world events.

| Setting | Default | What it does |
|---|---|---|
| Day Time Speed Rate | 1 | How fast time passes during the day. Higher makes days shorter. |
| Night Time Speed Rate | 1 | How fast time passes at night. Higher makes nights shorter. |
| EXP Rate | 1 | How much experience players and Pals earn. Higher levels everyone up faster. |
| Work Speed Rate | 1 | How fast work gets done at bases, such as crafting and building. Higher is faster. |
| Enable Invader Enemies | True | Turns raids on player bases on or off. |
| Enable Predator Boss Pals | True | Turns predator boss Pals in the wild on or off. |
| Enemy Camps Near Bases | False | Lets enemy camps appear near player bases. |
| Enable Fast Travel | True | Turns fast travel on or off. |
| Fast Travel Between Bases Only | False | When on, players can only fast travel between bases. |
| Select Start Location By Map | False | Lets new players pick where they start on the map. |
| Supply Drop Interval | 180 | Minutes between supply drops (meteorites). Lower means more frequent drops. |
| Fishing Difficulty | 1 | How hard the fishing minigame is, from `0.1` (easiest) to `1` (normal). |
| Disabled Technologies | Empty | Technologies players can't unlock, as technology IDs separated by commas (for example `PALBOX, RepairBench`). Leave it empty to allow everything. |
| Randomizer Type | Off | Shuffles which Pals spawn where. **By region** randomizes within each region. **Fully random** randomizes everything. |
| Randomizer Seed | Empty | The seed for the randomizer. Use the same seed to get the same layout again. Leave it empty for a random seed. |
| Randomize Wild Pal Levels | False | Only used with the randomizer. When on, wild Pal levels are fully random. When off, levels stay in the normal range for each area. |

<h2 id="pals">Pals</h2>

Catching, hatching and how tough Pals are.

| Setting | Default | What it does |
|---|---|---|
| Pal Capture Rate | 1 | How easy Pals are to catch. Higher makes catching easier. |
| Pal Spawn Rate | 1 | How many wild Pals spawn. Higher means more Pals, which also makes the server work harder. |
| Pal Egg Hatching Time | 1 | Hours to hatch a Huge Egg. Smaller eggs take a share of this time. Lower hatches faster. |
| Pal Damage Rate (Attack) | 1 | Damage dealt by Pals. Higher makes Pals hit harder. |
| Pal Damage Rate (Defense) | 1 | Damage taken by Pals. **Higher makes Pals take more damage**, so lower makes them tougher. |
| Pal Stomach Decrease Rate | 1 | How fast Pals get hungry. Higher means they need food more often. |
| Pal Stamina Decrease Rate | 1 | How fast Pals use up stamina. Higher means they tire faster. |
| Pal HP Regen Rate | 1 | How fast Pals heal on their own. Higher is faster. |
| Pal HP Regen Rate (Sleeping) | 1 | How fast Pals heal while resting in the Palbox. Higher is faster. |
| Ranch Production Speed | 1 | How fast Pals at a ranch produce items. Higher is faster. |
| Allow Global Palbox Export | True | Lets players save Pals from this server to their Global Palbox. |
| Allow Global Palbox Import | False | Lets players bring Pals from their Global Palbox onto this server. Players can then bring in Pals raised elsewhere. |

<h2 id="players">Players</h2>

Survival rates, stat points and comfort options.

| Setting | Default | What it does |
|---|---|---|
| Player Damage Rate (Attack) | 1 | Damage dealt by players. Higher makes players hit harder. |
| Player Damage Rate (Defense) | 1 | Damage taken by players. **Higher makes players take more damage**, so lower makes them tougher. |
| Player Stomach Decrease Rate | 1 | How fast players get hungry. Higher means they need food more often. |
| Player Stamina Decrease Rate | 1 | How fast players use up stamina. Higher means they tire faster. |
| Player HP Regen Rate | 1 | How fast players heal on their own. Higher is faster. |
| Player HP Regen Rate (Sleeping) | 1 | How fast players heal while sleeping. Higher is faster. |
| Item Weight Rate | 1 | How heavy items are. Higher makes items heavier, so players can carry less. |
| Aim Assist (Controller) | True | Aim assist for players on a controller. |
| Aim Assist (Keyboard) | False | Aim assist for players on keyboard and mouse. |
| Player Persists After Logout | False | When on, a player's character stays in the world asleep after they log out. |
| Enable Non-Login Penalty | True | Applies a penalty to players who haven't logged in for a while. The game's official docs don't describe this setting. |
| Allow Stat Points: HP | True | Lets players spend stat points on HP. |
| Allow Stat Points: Attack | True | Lets players spend stat points on Attack. |
| Allow Stat Points: Stamina | True | Lets players spend stat points on Stamina. |
| Allow Stat Points: Carry Weight | True | Lets players spend stat points on Carry Weight. |
| Allow Stat Points: Work Speed | True | Lets players spend stat points on Work Speed. |

<h2 id="death">Death & PvP</h2>

What dying costs, and who can hurt whom.

| Setting | Default | What it does |
|---|---|---|
| Death Penalty | Items | What a player drops when they die. **Nothing**: no drops. **Items**: everything except equipped gear. **Items and gear**: all items. **Items, gear and Pals**: all items plus the Pals in their party. |
| Hardcore Mode | False | When on, players can't respawn after they die. |
| Character Recreate In Hardcore | False | In Hardcore Mode, lets a player who died make a new character. |
| Pal Loss On Death | False | When on, Pals that die are lost for good. |
| Respawn Cooldown | 5 | Seconds a player must wait before respawning. |
| Respawn Penalty Survival Time | 0 | If a player dies again within this many seconds of respawning, their next respawn cooldown is longer. `0` turns this off. |
| Respawn Penalty Multiplier | 2 | How much longer the respawn cooldown gets when the penalty above applies. `2` doubles it. |
| Enable PvP | False | Turns player versus player mode on. Turn on **Enable Player-to-Player Damage** too if players should be able to hurt each other. |
| Enable Player-to-Player Damage | False | Lets players damage other players. |
| Enable Friendly Fire | False | Lets players damage members of their own guild. |
| PvP: Show Base Item Counts On Map | False | Shows on the map how many PvP items each base holds. |
| PvP: Show Players On Map | False | Shows every player's location and PvP item count on the map. |
| PvP: Extra Drop On Kill | False | When PvP is on, a player who is killed drops an extra item. |
| PvP: Extra Drop Item ID | PlayerDropItem | The item ID of that extra drop. |
| PvP: Extra Drop Amount | 1 | How many of that item are dropped. |

<h2 id="items">Items & gathering</h2>

Drop rates, resource nodes and item clean-up.

| Setting | Default | What it does |
|---|---|---|
| Collection Drop Rate | 1 | How many items you get from gathering things like trees and rocks. Higher gives more. |
| Collection Object HP Rate | 1 | How much health trees, rocks and other gatherable objects have. Higher means more hits to break them. |
| Collection Object Respawn Rate | 1 | How fast gathered trees and rocks come back. The game's docs don't say which way higher goes, so test a change before relying on it. |
| Enemy Drop Item Rate | 1 | How many items defeated enemies drop. Higher gives more. |
| Item Corruption Multiplier | 1 | How fast food spoils. Higher spoils faster, and lower keeps food fresh longer. |
| Equipment Durability Damage Rate | 1 | How fast equipment wears out. Higher wears it out faster. |
| Max Dropped Items | 3000 | The most dropped items the world keeps at once. Lowering it can help a busy server run better. |
| Max Dropped UNKO Items | 100 | The most dropped "UNKO" (Pal droppings) items the world keeps at once. Only matters when **Active UNKO** is on. |
| Max Dropped Items With Physics | -1 | The most dropped items that still roll and fall with physics. `-1` lets the game decide. |
| Dropped Item Despawn Hours | 1 | Hours before a dropped item disappears. |
| Active UNKO | False | Turns on "UNKO", which the game's official docs don't describe. Best left off. |

<h2 id="bases">Bases & guilds</h2>

Base limits, building durability and guild rules.

| Setting | Default | What it does |
|---|---|---|
| Max Base Camps | 128 | The most bases allowed on the whole server. |
| Max Bases Per Guild | 4 | The most bases one guild can have. The game allows up to 10. More bases make the server work harder. |
| Max Base Camp Workers | 15 | The most Pals that can work at one base. The game allows up to 50. More workers make the server work harder. |
| Max Buildings Per Base | 0 | The most structures allowed in one base. `0` means unlimited. |
| Max Buildings Per Player | 0 | The most structures each player can place. `0` means unlimited. |
| Build Area Limit | False | When on, players can't build close to structures such as fast-travel points. |
| Build Object HP Rate | 1 | How much health structures have. Higher makes them sturdier. |
| Build Object Damage Rate | 1 | How much damage structures take. Higher makes them break faster. |
| Build Object Deterioration Rate | 1 | How fast structures decay over time. Higher decays faster, and `0` turns decay off. |
| Show Builder ID On Structures | False | Shows the ID of the player who placed each structure. Useful for finding out who built what. |
| Max Guild Players | 20 | The most players in one guild. |
| Guild Rejoin Cooldown | 0 | Minutes a player must wait before joining a guild again after leaving one. |
| Auto Reset Inactive Guilds | False | When on, a guild whose members don't log in for a while has its structures and base Pals deleted automatically. **This deletion is permanent.** |
| Inactive Guild Reset Hours | 72 | How long a guild must go without anyone logging in before it is reset. Only used when **Auto Reset Inactive Guilds** is on. |
| Defend Other Guild Players | False | Lets players defend members of other guilds. The game's official docs don't describe this setting. |
| Pickup Other Guild Death Drops | False | Lets players pick up items dropped by players from other guilds when they die. |
| Hide Other Guild Base Area FX | False | Hides the boundary effect around other guilds' bases. |

<h2 id="hosting">Updates & saves</h2>

Game updates, autosave, live map data and how the server is launched.

| Setting | Default | What it does |
|---|---|---|
| Auto Update | On | Updates the game when the server starts. Leave this on: players with a newer game version can't join a server that hasn't updated. |
| Auto Save Interval | 30 | Seconds between automatic world saves. |
| Use Backup Save Data | True | Keeps the game's own world backups in the save folder: copies from every 30 seconds, 10 minutes, hour and day. This uses more disk space. |
| Multithreading Launch Options | On | Starts the game with its multithreading options. The official guide says that from version 1.0, some servers run better with these off. If your server lags, try turning this off and restarting. |
| Mod Loader (UE4SS) | On | **Proton servers only.** Installs the UE4SS mod loader so Windows Palworld mods work. To get a clean server without mods, turn it off and reinstall the server. |
| Console Log Output | On | **Proton servers only.** Shows the game log in the panel console. If the server misbehaves, turn it off to run the standard build. |
| Show Player Joins/Leaves | On | **Proton servers only.** Shows players joining and leaving in the console. The server checks every 30 seconds. |
| Live Map Data | Off | Reports where players, Pals and bases are, so [Players & Map](/docs/game-servers/palworld/manage-players/#turn-on-live-map-data) can show guilds and bases. Can cost some performance and uses more data on a busy server. |
| Live Map Data Refresh (seconds) | 20 | How often guilds and bases refresh on the map, from 0 to 3600. Lower is fresher but adds load. Player positions aren't affected. |

<h2 id="advanced">Advanced</h2>

Rarely needed. Leave these at their defaults unless support asks you to change them.

| Setting | Default | What it does |
|---|---|---|
| Is Multiplayer | True | The game's multiplayer switch. The official docs don't describe it. Leave it on. |
| Max Co-op Players | 4 | The player limit for co-op sessions. To limit how many players can join your server, use **Max Players** under [Server](#server). |
| Difficulty | None | An overall difficulty preset. The game's official docs don't describe what other values do. Use the individual rates above instead. |
| Item Container Mark Dirty Interval | 1 | Seconds between forced updates of a storage box's contents while someone has it open. |
| Pawn Cull Distance | 15000 | How close (in cm) a Pal must be to a player for the server to keep sending its movement to that player. Allowed range is 5000 to 15000. Lowering it can help performance, because Pals farther away than this aren't sent to the player. |

</div>

For the full list of the game's own settings, see the [official Palworld documentation](https://docs.palworldgame.com/settings-and-operation/configuration).
