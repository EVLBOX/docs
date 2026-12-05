---
title: "Console Commands"
description: "Manage your Palworld server from the Nitro Panel console: list players, kick and ban, broadcast messages, save and shut down."
---

You can manage your Palworld server from the **Console** page in the Nitro Panel without joining the game. Type a command in the box under the console output and press **Enter**.

<img src="/docs/palworld/panel/console-start-stop.png" alt="The console page with the command box" width="1186" height="760" loading="lazy" />

Type `help` at any time to see the list of commands.

:::tip
To kick, ban or message players with buttons instead of commands, use the [Players & Map page](/docs/game-servers/palworld/manage-players/).
:::

## Commands

| Command | What it does |
|---|---|
| `help` | Lists the console commands. |
| `players` | Lists who is online, with their level, ping and user ID. |
| `info` | Shows the game version, server name, players online, server FPS, the in-game day and uptime. |
| `settings` | Shows the settings the game is using right now. Handy for checking that a change on the Game Config page took effect. |
| `save` | Saves the world now. |
| `broadcast <message>` | Sends a message to every player in game. Spaces are fine. |
| `kick <user id> [reason]` | Kicks a player. They can rejoin. |
| `ban <user id> [reason]` | Bans a player. |
| `unban <user id>` | Lifts a ban. |
| `shutdown [seconds] [message]` | Warns players, saves and stops the server. With no number it waits 15 seconds. |

Get user IDs from the `players` command. For example:

```
players
kick steam_76561198000000000 Please read the rules
broadcast Restarting in 5 minutes for the update
```

<img src="/docs/palworld/panel/console-broadcast.png" alt="A broadcast sent from the console" width="802" height="684" loading="lazy" />

:::tip
The **Stop** button saves the world and shuts the server down cleanly too, so you don't need to type `save` first.
:::

## Reading the console

Palworld prints very little on its own, so the panel adds its own status lines starting with `[EVLBOX]`. When you start the server, look for:

- `[EVLBOX] Settings applied` once your Game Config settings are written.
- `[EVLBOX] Server is up` once players can join.

<img src="/docs/palworld/panel/console-server-up.png" alt="Console output of a server starting" width="802" height="1024" loading="lazy" />

The console also warns you here if a setting couldn't be used, or if your world is ignoring your settings because of a `WorldOption.sav` file. See [If a setting doesn't take effect](/docs/game-servers/palworld/server-settings/#if-a-setting-doesnt-take-effect).

## In-game admin commands

Commands such as teleporting only work in game. See [Admin Commands](/docs/game-servers/palworld/admin-commands/) for how to become an admin and the full list.
