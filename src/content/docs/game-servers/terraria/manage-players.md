---
title: "Players and the World Map"
description: "See who is on your Terraria server, kick and ban players, message everyone, save the world and view a map of your world, all from the Nitro Panel."
---

The **Players & Map** page in the Nitro Panel shows who is on your Terraria server and lets you kick, ban and message them without joining the game. It also draws a map of your world. Open it from the server menu, between **Game Config** and **Files**.

<img src="/docs/terraria/panel/players-online.png" alt="The Players & Map page with players online" width="1170" height="324" loading="lazy" />

The line under the title shows how many players are online out of your player limit, how long the server has been up, and the game version. A tModLoader server also shows how many mods are loaded.

The player list needs the server to be running. If it's stopped, the page says so and asks you to start it. The [world map](#see-the-world-map) works either way.

It works the same on Vanilla, tModLoader and TShock servers.

## See who is online

The **Online** section lists everyone in the game by character name, with a player ID underneath. If nobody is playing, you'll see "Nobody is online right now."

Terraria has no accounts, so a player is whoever their character name says they are. Two players can't be online with the same name at once.

## Kick a player

1. Click **Kick** on the player's row.
2. Type a reason if you want one, then click **Kick**.

   <img src="/docs/terraria/panel/players-kick-dialog.png" alt="The kick dialog" width="624" height="299" loading="lazy" />

The player is removed from the game and can join again straight away.

## Ban a player

1. Click **Ban** on the player's row.
2. Type a reason if you want one, then click **Ban**.

   <img src="/docs/terraria/panel/players-ban-dialog.png" alt="The ban dialog" width="624" height="318" loading="lazy" />

The player is removed and can't join again. To let them back in, open the **Banned** section and unban them there. An unban works straight away, with no restart.

<img src="/docs/terraria/panel/players-banned.png" alt="The Banned section with one banned player" width="1170" height="250" loading="lazy" />

:::note[Who sees the reason?]
On Vanilla and tModLoader servers the player doesn't see your reason, because Terraria has no way to show one. On a TShock server a kicked player sees the reason, and a ban is stored in TShock's ban list with it.

Either way the reason is kept in your server's **Activity** tab, so you and your team know why.
:::

## Message everyone

Click **Message everyone** at the top, type your message and click **Send**. Every player in the game sees it in chat.

<img src="/docs/terraria/panel/players-message-dialog.png" alt="The Message everyone dialog" width="624" height="268" loading="lazy" />

## Save the world

Click **Save world** at the top to save the world right away, for example before you load the map or try something risky.

## See the world map

:::note
The map is in beta.
:::

Open the **Map** section and click **Load the map**. The page draws your world from its last save.

<img src="/docs/terraria/panel/players-map-load.png" alt="The Map section with the Load the map button" width="1170" height="285" loading="lazy" />

<img src="/docs/terraria/panel/players-map.png" alt="A Terraria world drawn on the Map section, with markers for spawn and town NPCs" width="1170" height="1092" loading="lazy" />

- **Drag** to move around. Zoom with the mouse wheel or the **+** and **−** buttons.
- **Whole world** zooms back out to fit the world on the page.
- Markers show the spawn point, the dungeon and your town NPCs. Zoom in to see the NPCs' names. **Hide markers** turns them off.
- Point at a spot to see where it is, the same way the game's compass and depth meter show it, for example "1200 ft east, 300 ft below the surface".
- The box at the bottom left shows the world's name and size, whether it's in Hardmode, and when it was last saved.

<img src="/docs/terraria/panel/players-map-zoomed.png" alt="The map zoomed in, with town NPC names showing" width="1170" height="1092" loading="lazy" />

Things to know about the map:

- **It isn't live.** It shows the world as it was last saved and doesn't show where players are. For an up-to-date map, click **Save world**, then **Load again**.
- **It works while the server is stopped**, so you can look at a world without starting it.
- **If you have more than one world**, pick one from the **World** list. The world your server is set to run is marked **(running)**.
- **On a tModLoader server**, blocks added by mods aren't drawn. Everything else is.
- **Worlds over 100 MB** are too big to draw. A large Terraria world is far smaller than that.
- **Your world stays private.** The map is drawn in your own browser. Your world file goes from your server to the page and nowhere else.

The world drawing uses [TerraMap](https://github.com/TerraMap/terramap.github.io) by Jason Coon.

## Let others use Players & Map

If you've given someone access to your server as a [sub-user](/docs/getting-started/nitro-panel/subusers/), they need the Players permissions on the **Users** tab. You can let them see the players and the ban list, see the map, or manage players (kick, ban, unban, message and save).

To see the world map, a sub-user needs the map permission and the permission to read file contents, because the map loads your world file.

Every kick, ban, unban, message and save is recorded in your server's **Activity** tab, with who did it and the reason. Loading the map is recorded there too, as a download of the world file.

:::tip
You can do the same things by typing [console commands](/docs/game-servers/terraria/admin-commands/). On a TShock server you can also moderate from inside the game. See [Set Up TShock](/docs/game-servers/terraria/tshock-setup/).
:::
