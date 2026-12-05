---
title: "How to Schedule Server Restarts"
description: "Set up a schedule in the Nitro Panel to restart your Palworld server every few hours or at the same time each day."
---

A scheduled restart keeps your Palworld server fresh and picks up game updates without you having to remember. Each restart also [checks for an update](/docs/game-servers/palworld/update-server/).

## Create a schedule

1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and open **Schedules** in the server menu.
2. Click **Create Schedule** and fill it in:
   - **Name**: anything that helps you recognise it, such as `Restart every 8 hours`.
   - **Minute** and **Hour**: when it runs. See the examples below.
   - Leave the day, month and weekday fields as `*` to run every day.
3. Click **Create Schedule**.

   ![Creating a schedule that runs every 8 hours](/docs/palworld/panel/schedules-create.png)

### When it runs

The **Minute** and **Hour** fields use a 24-hour clock in your panel's time zone.

| To run | Minute | Hour |
|---|---|---|
| Every 8 hours, on the hour | `0` | `*/8` |
| Every 12 hours | `0` | `*/12` |
| Every day at 8:15 am | `15` | `8` |
| Every day at 8:15 pm | `15` | `20` |

![Creating a schedule that runs every day at 8:15](/docs/palworld/panel/schedules-create-daily.png)

## Add the restart task

A schedule does nothing until you give it a task.

1. Click your new schedule to open it, then click **New Task**.
2. Set **Action** to **Send power action** and **Payload** to **Restart the server**.
3. Click **Create Task**.

   ![A task that restarts the server](/docs/palworld/panel/schedules-task.png)

The schedule now shows its task and when it will run next. Use **Run Now** to test it, or edit or delete the schedule at any time.

![A schedule with its restart task and next run time](/docs/palworld/panel/schedules-detail.png)

:::tip
Players get kicked when the server restarts. Pick a time when nobody is usually on, or send a warning first by adding a **Send command** task before the restart, such as `broadcast Restarting in 5 minutes`, and give the restart task a **Time Offset** of 300 seconds. See [Console Commands](/docs/game-servers/palworld/rcon-commands/).
:::

## Start the server if it's stopped

To have the server start again after a crash, make a second schedule with a **Start the server** power action, and turn off **Only When Server Is Online** so it runs while the server is stopped.
