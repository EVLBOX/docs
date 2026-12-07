---
title: "Terraria Server Console Commands"
description: "Every console command for a Terraria server: kick, ban, say, save, time and more, plus the TShock commands you'll use most, typed in the Nitro Panel console or in game."
---

There are three ways to manage players and your server on Terraria:

- **[Players & Map](/docs/game-servers/terraria/manage-players/)** in the Nitro Panel: kick, ban, unban and message players with buttons. This works on every server type.
- **[The panel console](#console-commands)**: type commands without joining the game.
- **[In game](#tshock-commands)**, on a TShock server only: log in as an admin and type commands in chat.

:::note
Plain Terraria has no admins and no in-game admin commands. On a Vanilla or tModLoader server, everything is done from the panel. If you want to moderate from inside the game, [switch to TShock](/docs/game-servers/terraria/switch-server-type/).
:::

## Console commands

Open the **Console** page in the [Nitro Panel](https://nitro.evlbox.com), type a command in the box under the console output and press **Enter**. Type `help` at any time to see the list.

<img src="/docs/terraria/panel/console-help.png" alt="The console after typing help" width="802" height="1058" loading="lazy" />

These are the commands on a Vanilla or tModLoader server.

### Players

| Command | What it does |
|---|---|
| `playing` | Lists who is online. |
| `kick <player>` | Kicks a player by character name. They can rejoin. |
| `ban <player>` | Bans a player by character name. The player has to be online. |
| `say <message>` | Sends a message to every player, shown as coming from the server. |

To lift a ban, use the **Banned** section of [Players & Map](/docs/game-servers/terraria/manage-players/#ban-a-player). There is no unban command.

### World

| Command | What it does |
|---|---|
| `save` | Saves the world now. |
| `dawn` | Sets the time to dawn. |
| `noon` | Sets the time to noon. |
| `dusk` | Sets the time to dusk. |
| `midnight` | Sets the time to midnight. |
| `time` | Shows the in-game time. |
| `settle` | Settles all liquids. |
| `seed` | Shows the world's seed. |

### Server

| Command | What it does |
|---|---|
| `help` | Lists the console commands. |
| `version` | Shows the server's version. |
| `port` | Shows the port the server listens on. |
| `maxplayers` | Shows the player limit. |
| `motd` | Shows the message of the day. |
| `motd <message>` | Changes the message of the day until the next restart. |
| `password` | Shows the server password. |
| `password <password>` | Changes the server password until the next restart. |
| `clear` | Clears the console window. |
| `exit` | Saves the world and stops the server. The **Stop** button does the same. |
| `exit-nosave` | Stops the server **without** saving. Everything since the last save is lost. |

A tModLoader server also has `modlist`, which lists the mods that are loaded. Mods can add commands of their own, and `help` lists them.

For example:

```
playing
kick Griefer
say Restarting in 5 minutes
```

:::caution
`motd` and `password` only last until the server restarts. To change them for good, use [Game Config](/docs/game-servers/terraria/server-settings/), which writes them at every start.
:::

### Reading the console

Lines that start with `[EVLBOX]` come from the panel, not the game. When you start the server, look for:

- `[EVLBOX] Settings applied.` once your Game Config settings are written.
- `Type 'help' for a list of commands` once players can join.

<img src="/docs/terraria/panel/console-server-up.png" alt="Console output of a Terraria server starting" width="802" height="1058" loading="lazy" />

A new world takes a minute or two to create before the server is ready. The console shows the progress.

The commands you type are shown back as `> command`.

## Commands players can use

Any player can type these in the in-game chat on any server type. Press **Enter** to open chat.

| Command | What it does |
|---|---|
| `/playing` | Lists who is online. |
| `/roll` | Rolls a number from 1 to 100. |
| `/me <action>` | Sends an action message, such as "Jeer waves". |
| `/p <message>` | Sends a message to your team only. |

## TShock commands

On a [TShock server](/docs/game-servers/terraria/tshock-setup/), admins type commands in the in-game chat, starting with `/`. You have to be logged in to an account with the right permissions. Type `/help` to see every command your account can use.

The same commands work in the panel console, which always has full permissions. In the console the `/` is optional.

### Accounts and groups

| Command | What it does |
|---|---|
| `/register <password>` | Creates an account for your character. |
| `/login <password>` | Logs you in. |
| `/password <old> <new>` | Changes your own password. |
| `/user add <name> <password> <group>` | Creates an account in a group. |
| `/user group <name> <group>` | Moves an account to another group, for example to make someone an admin. |
| `/user del <name>` | Deletes an account. |
| `/group list` | Lists the groups. |

### Players

| Command | What it does |
|---|---|
| `/who` | Lists who is online. |
| `/kick <player> [reason]` | Kicks a player. |
| `/ban add <player> [reason]` | Bans a player. |
| `/ban list` | Lists the bans, each with a ticket number. |
| `/ban del <ticket number>` | Lifts a ban. |
| `/mute <player>` | Stops a player from chatting. Run it again to unmute. |
| `/tp <player>` | Teleports you to a player. |
| `/tphere <player>` | Teleports a player to you. |

### World

| Command | What it does |
|---|---|
| `/time <day, night, noon or midnight>` | Sets the time. |
| `/save` | Saves the world. |
| `/spawn` | Takes you to the world spawn. |
| `/butcher` | Kills the enemies near you. |
| `/spawnmob <name> [amount]` | Spawns enemies or NPCs. |
| `/spawnboss <name>` | Spawns a boss. |
| `/item <name> [amount]` | Gives you an item. |
| `/give <item> <player> [amount]` | Gives an item to a player. |
| `/region` | Protects areas so only chosen players can build there. Type `/region help` for how. |
| `/broadcast <message>` | Sends a message to every player. |
| `/reload` | Reloads TShock's settings files after you edit them. |

TShock has many more commands than these. See the [TShock documentation](https://github.com/Pryaxis/TShock) for the full list and for permissions.

:::tip
To stop a TShock server, use the **Stop** button in the panel. It saves the world first.
:::
