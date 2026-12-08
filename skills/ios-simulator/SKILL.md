---
name: ios-simulator
description: Coordinate iOS Simulator jobs with one device, a shared lock and one derived data folder per project. Use before builds, UI tests, screenshots, launches or cleanup.
---

# iOS Simulator: one device and one build folder per project

Simulators can consume substantial memory and disk space. Reuse a small device pool, run one simulator job at a time and shut idle devices down.

## Before you start

1. Run `zsh scripts/sim-check.sh` from this skill folder. It reports booted devices, disk use, runtimes, builds and the shared lock.
2. Use a device already booted. If none is booted, boot one named device in your project's configuration. Avoid booting a second phone at the same time.
3. Run simulator work through `bash scripts/sim-lock.sh run <label> -- <command>`. For a multi-command job, use `acquire <label> --wait 600` and `release <label>`. `status` reports the holder. The lock expires when its process dies or after 90 minutes, and `run` releases it even when the command fails. Also check for a live `xcodebuild` process.
4. Agree on your project's kept devices before creating, cloning, erasing or deleting one. Runtime downloads also need the owner's approval.

The lock defaults to `${XDG_CACHE_HOME:-$HOME/.cache}/agent-skills/sim-lock.d`. Set `SIM_LOCK_DIR` to share a different path among sessions.

## While you work

- Use one fixed `-derivedDataPath` per project, such as `${HOME}/Library/Caches/<project>-build/dd`. Share it across worktrees and sessions. Run one build at a time on it.
- Pass `-destination "id=<udid>"`; a device name may match another runtime.
- Prefer `-only-testing:` for changed tests. A full UI suite belongs in release checks.
- Capture with `xcrun simctl io <udid> screenshot <file>`. Record video only when the task needs it.
- Open the Simulator window only when visual inspection needs it.
- Before each scripted tap, inspect the current screen and control state. After the tap, confirm the new state. Skip a tap when the control is already in the target state.

## When you finish

Run `zsh scripts/sim-done.sh <udid> <derived-data-path> <bundle-id>` from this folder. It quits the app, removes a per-task build folder if supplied and shuts down the device when no other build or lock holder needs it. It keeps the shared build folder.

## Cleanup

- Shut down idle devices and quit the Simulator app when none is booted.
- Review devices outside your kept set before deleting them. Another session may be using one.
- For a shut-down device, clear safe caches only after checking their paths and sizes. `xcrun simctl delete unavailable` removes unavailable devices.
- Delete your own scratch builds. Keep the shared derived data folder unless the owner chooses to reset it.
- Get approval before erasing a kept device, changing the kept set, downloading a runtime or installing a new tool.

## Optional simulator trimming

`simslim` can disable background services inside one simulator and restore them with `simslim off`. If you use it, keep StoreKit for purchase tests, `web` for universal links and connectivity or messaging for companion-device tests. Turn it off before testing services it disables. Measure before and after.

The included scripts replace private machine-specific lock and cleanup hooks.
