---
title: "Set Up TShock on your Terraria Server"
description: "Make yourself the owner of a TShock Terraria server with the setup code, add admins, and find TShock's settings, accounts, backups and plugins in the Nitro Panel."
---

TShock is a Terraria server with admin tools built in: player accounts, groups with permissions, protected regions, anti-cheat and plugins. Players join it from plain Terraria.

TShock can be one Terraria version behind after a Terraria update, and players need exactly the same version as the server. See [Players get a version mismatch](/docs/game-servers/terraria/update-server/#players-get-a-version-mismatch).

:::note
This page is for the **Terraria (TShock)** server type. If your server is Vanilla or tModLoader, [switch it to TShock](/docs/game-servers/terraria/switch-server-type/) first.
:::

You don't need any of this to kick and ban. [Players & Map](/docs/game-servers/terraria/manage-players/) in the Nitro Panel does that on every server type. Set up TShock accounts when you want to moderate and use admin commands from inside the game.

## Make yourself the owner

A new TShock server has no admin. There are two ways to make yourself the owner. Both end with the same owner account.

### Option 1: From the panel console

The panel console always has full permissions, so you can create your account there.

1. Start your server and open the **Console** page in the [Nitro Panel](https://nitro.evlbox.com).
2. Type this in the command box, with your own name and password, and press **Enter**:

   ```
   user add YourName YourPassword owner
   ```

3. [Join your server](/docs/game-servers/terraria/connect-to-server/) in Terraria.
4. Press **Enter** to open chat and log in:

   ```
   /login YourName YourPassword
   ```

### Option 2: With the setup code, in game

Until your server has an account, it shows a setup code in the console every time it starts:

<img src="/docs/terraria/panel/console-tshock-setup.png" alt="The TShock setup code in the console" width="802" height="1058" loading="lazy" />

```
[EVLBOX] TShock admin setup: join the game and type   /setup 1234567
```

The code is also in the file `tshock-data/setup-code.txt`.

1. [Join your server](/docs/game-servers/terraria/connect-to-server/) in Terraria.
2. Press **Enter** to open chat and type `/setup` followed by your code, for example `/setup 1234567`. You are now a temporary superadmin.
3. Create your owner account with your own name and password:

   ```
   /user add YourName YourPassword owner
   ```

4. Log in to it:

   ```
   /login YourName YourPassword
   ```

5. Type `/setup` once more, with no code. This switches the setup code off so nobody else can use it.

### After that

Type `/login YourName YourPassword` each time you join.

:::caution
Use a strong password that you don't use anywhere else. Anyone who can log in to an owner account controls your server.
:::

## Add admins

Have the player join and make an account with `/register theirpassword`. Then move their account into an admin group, in game or from the panel console:

```
/user group TheirName admin
```

TShock comes with these groups, from least to most powerful:

| Group | For |
|---|---|
| `guest` | Players who aren't logged in |
| `default` | Players who are logged in |
| `vip` | Trusted players. Can use reserved slots |
| `newadmin` | Can kick, ban and mute |
| `admin` | Adds world and spawning commands |
| `trustedadmin` | Adds most server management commands |
| `owner` | Everything |

To take admin away again, move the account back with `/user group TheirName default`.

For the commands admins can use, see [TShock commands](/docs/game-servers/terraria/admin-commands/#tshock-commands).

## TShock settings

The most used TShock settings are on the **TShock** category of [Game Config](/docs/game-servers/terraria/server-settings/): spawn protection, PvP, requiring logins, the whitelist, reserved slots, backups, tombstones and building. See the [Settings Reference](/docs/game-servers/terraria/settings-reference/#tshock) for what each one does.

<img src="/docs/terraria/panel/gameconfig-tshock.png" alt="The TShock category of Game Config" width="1170" height="910" loading="lazy" />

Everything else is in the `tshock-data` folder in **Files**:

<img src="/docs/terraria/panel/files-tshock-data.png" alt="The tshock-data folder in Files" width="1170" height="402" loading="lazy" />

| File | What it holds |
|---|---|
| `config.json` | All of TShock's settings |
| `sscconfig.json` | Server-side characters |
| `motd.txt` | The welcome message players see when they join. TShock uses this instead of **Message of the Day** in Game Config |
| `whitelist.txt` | Who may join when **Whitelist** is on |
| `tshock.sqlite` | Accounts, groups, bans and regions. Don't edit it by hand |
| `backups` | TShock's world backups |
| `logs` | TShock's logs |

To change a setting that isn't in Game Config, stop the server, edit `tshock-data/config.json` and start the server. Your edits are kept. The settings that Game Config has on its page, plus the port, player limit and password, are written into that file at every start, so change those in Game Config.

### Journey powers

On a TShock server, Journey powers aren't set in Game Config. TShock decides who can use each power with group permissions that start with `tshock.journey`. See the [TShock documentation](https://github.com/Pryaxis/TShock).

## TShock's own backups

While players are online, TShock copies the world into `tshock-data/backups` every 10 minutes and keeps each copy for 4 hours. Change both with **Backup Interval** and **Keep Backups For** in Game Config.

Each copy is named after the world with the date and time added, for example `world.wld.2026-12-07T01.23.45Z.bak`. The time is in UTC.

To go back to one of these copies:

1. Stop the server.
2. In **Files**, go to `saves/Worlds` and rename the current world file out of the way, for example from `world.wld` to `world-old.wld`.
3. Open `tshock-data/backups` and move the copy you want into `saves/Worlds`.
4. Rename the copy to your world's file name, for example `world.wld`.
5. Start the server.

These are short-term copies. For older ones, see [Restore a world](/docs/game-servers/terraria/world-saves/#restore-a-world).

## Plugins

TShock plugins are `.dll` files that go in the `tshock/ServerPlugins` folder.

1. Stop the server.
2. In **Files**, open `tshock/ServerPlugins` and upload the plugin's `.dll` file.
3. Start the server and check the console for errors.

A plugin's own settings usually appear in `tshock-data` after its first start.

:::caution[Keep a copy of your plugins]
[Reinstalling or updating the server](/docs/game-servers/terraria/update-server/) replaces the `tshock` folder, plugins included. Upload your plugins again afterwards. Your `tshock-data` folder, with all accounts and settings, is kept.
:::

Plugins are built for a specific TShock version, and are third-party software that our support can't fix. If the server won't start after you add one, remove it and start again.

## Lost your owner password?

Use the panel console, which always has full permissions:

```
user password YourName NewPassword
```
