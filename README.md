# Capacitor Background Geolocation Plugin: Location Tracking and Geofencing

<a id="background-geolocation"></a>

Track precise location in the background and monitor native geofences on iOS and Android. Built for delivery, fitness and field service apps that keep tracking when the screen is off.

`@capgo/background-geolocation` is a Capacitor plugin for iOS and Android, with a web fallback for development, usable in Ionic and plain Capacitor apps.

<a href="https://capgo.app/?ref=plugin_background_geolocation"><img src="https://capgo.app/readme-banner.svg?repo=Cap-go/capacitor-background-geolocation" alt="Capgo - Build Capacitor apps with AI, ship updates instantly" /></a>

<div align="center">
  <p><b>Capgo</b>: push fixes to your Capacitor users in minutes, build signed iOS and Android apps without a Mac, and roll back in one click.</p>
  <h2><a href="https://capgo.app/register/?ref=plugin_background_geolocation">➡️ Get started for free</a></h2>
  <p>14-day free trial. No credit card required</p>
</div>

> 🤖 **Building with an AI coding agent?** Install [Capgo skills](https://capgo.app/skills/?ref=plugin_background_geolocation) so Claude Code, Codex, Cursor, Copilot, or Gemini CLI know how to install and use `@capgo/background-geolocation` in your Capacitor app: `npx skills add Cap-go/capgo-skills`. Then ask your agent: *"Add @capgo/background-geolocation to my Capacitor app and wire it up."* [Agent setup guides](https://capgo.app/agents/?ref=plugin_background_geolocation) · [Hosted MCP](https://capgo.app/docs/ai/mcp/?ref=plugin_background_geolocation)

<p align="center">
  <img src="https://raw.githubusercontent.com/Cap-go/capacitor-background-geolocation/main/assets/github-social-preview.png" alt="@capgo/background-geolocation for Capacitor apps" width="300" />
</p>

## Built and maintained with AI

We build, improve and fix our plugins with heavy use of AI, so issues usually get fixed in under a day and pull requests get feedback the same day. A human still reviews, tests and merges 50+ pull requests daily.

- Most plugin issues get a fix pull request the same day, often within a couple of hours, and are usually resolved in one to two days.
- Every pull request goes through our AI review system, usually within minutes.
- Our AI pre-checks tests, code review, conventions and security, then a human reviews, tests and merges.
- A human, Martin, reviews, tests and merges 50+ pull requests every day.
- In the last 90 days, 95% of plugin issues were resolved.

[Learn more about how we build with AI](https://capgo.app/docs/plugins/ai-engineering/)

## Key features

- **Background tracking**: `start()` streams location updates with options such as `distanceFilter` and a background notification message, `stop()` ends them.
- **Native uploads**: send locations to your `url` from native code, and change headers on the fly with `updateHeaders()`.
- **Geofencing**: `addGeofence()`, `removeGeofence()`, `removeAllGeofences()` and `getMonitoredGeofences()`, with `geofenceTransition` and `geofenceError` events.
- **Route guidance**: `setPlannedRoute()` plays a sound when the user leaves a planned route.
- **Permissions**: `checkPermissions()`, `requestPermissions()` and `openSettings()`.
- **Platforms**: iOS and Android. iOS uses Core Location, Android uses Google Play services location with a foreground service.

A Capacitor plugin for accurate background location tracking and native geofencing on iOS and Android.
Use it to stream precise location updates, monitor circular geofence regions, react to enter/exit events in JavaScript, and POST geofence transitions natively while the WebView is suspended.

## Features

- Accurate foreground and background geolocation without a paid license.
- Native geofencing on iOS and Android for circular regions.
- Enter and exit events through `geofenceTransition` while the app is alive.
- Native webhook delivery for geofence transitions when the WebView is suspended.
- A web fallback for development and browser-based testing.

## This plugin's history

Interestingly enough, this plugin has a lot of history. The initial solution from [Transistorsoft](https://github.com/transistorsoft) was a great piece of software, and I ([HarelM](https://github.com/HarelM)) encourage using it if it fits your needs.  
I tried it and understood that it prioritizes battery life over accuracy, which wasn't the right fit for my hiking app.  
There was a very good fork maintained by **mauron85** specifically for that use case, and I was happy to help maintain it.  
But at some point, **mauron85** stopped responding to messages on GitHub, and no one could continue maintaining it.  
I hope mauron85 is safe and sound somewhere.  

So I created a fork and started maintaining it [here](https://github.com/HaylLtd/cordova-background-geolocation-plugin).  
It served me well for over half a decade, but I felt it was hard to maintain due to all its history, features, and bug fixes.  
I also felt like there was a barrier to introducing new features because of its complexity.

So I started exploring what it would take to reduce that complexity, at the same time, I was envious of how small [`@capacitor-community/background-geolocation`](https://github.com/capacitor-community/background-geolocation) is.  
I took the best of both worlds: tried to reduce the codebase in the original Cordova plugin and add some robustness to the Capacitor plugin.  

That's how I ended up maintaining this one.  
I hope you'll enjoy it!


## Plugin comparison

A short comparison between the three main background-geolocation plugins commonly used in Capacitor apps.

| Plugin | Accuracy | Background | Geofencing | Native transition POST | Pricing |
|--------|----------|------------|------------|------------------------|---------|
| `@capacitor-community/background-geolocation` (Community) | Not accurate | Yes | No | No | Free |
| `@capgo/background-geolocation` (this plugin) | Accurate | Yes | iOS and Android | Yes, for geofence transitions | Free |
| Transistorsoft (original) | Accurate | Yes | Yes | Yes, built-in HTTP uploader | Paid |

Notes:
- The Community plugin is lightweight and continues to work in the background, but it is known to be less accurate than the options below.
- This Cap-go plugin aims to provide accurate location fixes, reliable background operation, and native geofence enter/exit handling without requiring a paid license.
- Native geofence POST delivery is useful when iOS or Android wakes native code for a region transition but the Capacitor WebView is not running.
- Transistorsoft's plugin is a mature, accurate solution that also includes a broader HTTP uploader. It is a commercial product and requires a paid license for full use.


## Usage

```javascript
import { BackgroundGeolocation } from "@capgo/background-geolocation";

BackgroundGeolocation.start(
    {
        backgroundMessage: "Cancel to prevent battery drain.",
        backgroundTitle: "Tracking You.",
        requestPermissions: true,
        stale: false,
        distanceFilter: 50
    },
    (location, error) => {
        if (error) {
            if (error.code === "NOT_AUTHORIZED") {
                if (window.confirm(
                    "This app needs your location, " +
                    "but does not have permission.\n\n" +
                    "Open settings now?"
                )) {
                    // It can be useful to direct the user to their device's
                    // settings when location permissions have been denied. The
                    // plugin provides the 'openSettings' method to do exactly
                    // this.
                    BackgroundGeolocation.openSettings();
                }
            }
            return console.error(error);
        }
        return console.log(location);
    }
).then(() => {
    // When location updates are no longer needed, the plugin should be stopped by calling
    BackgroundGeolocation.stop();
});

// Set a planned route to get a notification sound when a new location arrives and it's not on the route:
        
BackgroundGeolocation.setPlannedRoute({soundFile: "assets/myFile.mp3", route: [[1,2], [3,4]], distance: 30 });
```

<a id="native-geofencing"></a>

## Native geofencing on iOS and Android

Use native geofencing when you need lightweight location boundaries such as stores, job sites, delivery zones, campuses, or check-in areas. The plugin monitors geofences natively and emits JavaScript events while the app is active. Android background delivery is optional and only requested when you opt in.

```javascript
import { BackgroundGeolocation } from "@capgo/background-geolocation";

// Geofencing can notify JavaScript while the app is alive.
await BackgroundGeolocation.setupGeofencing({
    notifyOnEntry: true,
    notifyOnExit: true,
    payload: { userId: "123" }
});

await BackgroundGeolocation.addGeofence({
    identifier: "office",
    latitude: 37.33182,
    longitude: -122.03118,
    radius: 150
});

const handle = await BackgroundGeolocation.addListener(
    "geofenceTransition",
    (event) => console.log(event.identifier, event.transition)
);

await BackgroundGeolocation.removeGeofence({ identifier: "office" });
handle.remove();
```

### Android background geofence permission

The plugin does not add `ACCESS_BACKGROUND_LOCATION` by default and does not request it unless you explicitly opt in. Apps that only use foreground location can omit this permission.

Opt in only when you need Android geofence transitions while the app is in the background:

```xml
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
```

```javascript
await BackgroundGeolocation.setupGeofencing({
    url: "https://api.example.com/geofences",
    backgroundLocation: true
});
```

### iOS geofence transitions with the app closed

iOS relaunches a terminated app in the background to deliver a region crossing, but Capacitor only creates its plugins once a view controller has loaded its view. In a scene-based app that happens when a scene connects, which a background relaunch may never do, so a crossing delivered to a location manager owned by the plugin is lost. The plugin therefore keeps the location manager that monitors geofences in `GeofenceRelay`, a singleton that lives outside the plugin, and the app starts it from its app delegate:

```swift
#if canImport(CapgoBackgroundGeolocationPlugin)
import CapgoBackgroundGeolocationPlugin // Swift Package Manager
#else
import CapgoBackgroundGeolocation // CocoaPods
#endif

func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
    GeofenceRelay.shared.start()
    return true
}
```

With that call in place, when iOS relaunches the app for a crossing, the crossing is built from the persisted geofence setup, POSTed to `url` with `headers`, and kept on disk for `geofenceTransition` listeners until the WebView loads, even if iOS ends that background launch first. iOS relaunches the app for this only with Always location access. In one test on an iPhone with iOS 26.6 the relaunch also happened with Background App Refresh turned off for the app, but Apple does not document this, so test it for your app. Without the call, crossings are still delivered while the app is running or suspended, as before.

Transitions are queued on disk and sent in order, again on the next launch, crossing, network return, return to the foreground, or `updateHeaders()` call. A POST that fails for lack of network, with a 5xx, a 408 or a 429, or with a 401 or 403 stays queued; any other response removes it. The queue keeps the newest 100 transitions, none older than seven days, and is emptied when `url` changes or `clearGeofenceQueue()` is called; call it when the user signs out, since queued transitions go out with the headers in place when they are sent. Each transition carries `time`, when the phone detected the crossing, since a queued POST can arrive much later. On Android, WorkManager retries every POST that does not get a 2xx response.

```javascript
// If you just want the current location, try something like this. The longer
// the timeout, the more accurate the guess will be. I wouldn't go below about 100ms.
function guessLocation(callback, timeout) {
    let last_location;
    BackgroundGeolocation.start(
        {
            requestPermissions: false,
            stale: true
        },
        (location) => {
            last_location = location || undefined;
        }
    ).then(() => {
        setTimeout(() => {
            callback(last_location);
            BackgroundGeolocation.stop();
        }, timeout);
    });
}
```

## Location log

The callback only runs while the WebView does, and a location POSTed to `url` is dropped when its request fails. With `locationLog` on, every location is also added to a file on the device. It's written from native code, so it records for as long as tracking runs, and it survives app restarts and reboots.

```javascript
await BackgroundGeolocation.start(
    {
        backgroundMessage: "Sharing your location.",
        locationLog: true
    },
    (location, error) => console.log(location, error)
);

// Later, when the app returns to the foreground or the network is back
const { entries } = await BackgroundGeolocation.getLocationLog();
if (entries.length > 0) {
    // Use the entries, for example upload them, then remove the ones that were read
    await BackgroundGeolocation.clearLocationLog({ upToId: entries[entries.length - 1].id });
}
```

Each entry is a `Location` with an `id`. The ids only go up, so clearing with `upToId` never removes a location that arrived after the read. The log holds up to `locationLogMaxEntries` locations, and `limit` and `afterId` read it in pages. It's left out of device backups, so on a restored device it starts empty and the ids start again at 1.

### Optional SQLite location log

The default build stores the log in a rolling file and does not compile SQLite code. To opt in to the SQLite backend (POST status per entry, same model as the original PR #92), set this in `capacitor.config` and run `npx cap sync`:

```typescript
plugins: {
  BackgroundGeolocation: {
    locationLogSqlite: true
  }
}
```

Then pass `locationLogSqlite: true` in `start()` together with `locationLog: true`. If you request `locationLogSqlite` without enabling it in `capacitor.config`, `start()` rejects with a clear error.

On iOS, `npx cap sync` toggles the optional `ios/SqliteLocationLog` sources in the podspec and adds those sources plus `sqlite3` to the main SPM target in `Package.swift` (default checkout does not compile or link SQLite). On Android, sync sets `backgroundGeolocation.locationLogSqlite.include` in `android/gradle.properties`.

To confirm the default dependency graph excludes SQLite: `cd android && ./gradlew :dependencies --configuration releaseCompileClasspath` (no `sqliteEnabled` sources), and in `Package.swift` / `CapgoBackgroundGeolocation.podspec` the SQLite lines stay commented until sync enables them.

## Documentation

Read the full [Capacitor Background Geolocation plugin documentation](https://capgo.app/docs/plugins/background-geolocation/) on the Capgo docs, or start with the [Capacitor Background Geolocation getting started guide](https://capgo.app/docs/plugins/background-geolocation/getting-started/).

Comparing options? Read the [Transistorsoft background geolocation alternative guide](https://capgo.app/blog/transistorsoft-background-geolocation-alternative/).

<a id="compatibility"></a>

## Capacitor version compatibility

| Plugin version | Capacitor compatibility | Maintained |
| -------------- | ----------------------- | ---------- |
| v9.\*.\* | v9.\*.\* | ✅ |
| v8.\*.\* | v8.\*.\* | On demand |
| v7.\*.\*       | v7.\*.\*                | On demand   |
| v6.\*.\*       | v6.\*.\*                | ❌          |
| v5.\*.\*       | v5.\*.\*                | ❌          |

> **Note:** The major version of this plugin follows the major version of Capacitor. Use the version that matches your Capacitor installation (e.g., plugin v9 for Capacitor 9). Only the latest major version is actively maintained.

<a id="installation"></a>

## Install the Capacitor Background Geolocation plugin

You can use our AI-Assisted Setup to install the plugin. Add the Capgo skills to your AI tool using the following command:

```bash
npx skills add https://github.com/cap-go/capacitor-skills --skill capacitor-plugins
```

Then use the following prompt:

```text
Use the `capacitor-plugins` skill from `cap-go/capacitor-skills` to install the `@capgo/background-geolocation` plugin in my project.
```

If you prefer Manual Setup, install the plugin by running the following commands and follow the platform-specific instructions below:

This plugin supports Capacitor v8:

| Capacitor  | Plugin |
|------------|--------|
| v8         | v8     |

```sh
bun add @capgo/background-geolocation
bunx cap update
```

### iOS
Add the following keys to `Info.plist.`:

```xml
<dict>
  ...
  <key>NSLocationWhenInUseUsageDescription</key>
  <string>We need to track your location</string>
  <key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
  <string>We need to track your location while your device is locked.</string>
  <key>UIBackgroundModes</key>
  <array>
    <string>location</string>
  </array>
  ...
</dict>
```

### Android

Set the the `android.useLegacyBridge` option to `true` in your Capacitor configuration. This prevents location updates halting after 5 minutes in the background. See https://capacitorjs.com/docs/config and https://github.com/capacitor-community/background-geolocation/issues/89.

On Android 13+, the app needs the `POST_NOTIFICATIONS` runtime permission to show the persistent notification informing the user that their location is being used in the background. This runtime permission is requested after the location permission is granted.

For background geofencing on Android 10+, the app also needs `ACCESS_BACKGROUND_LOCATION` and `backgroundLocation: true` in `setupGeofencing()`. Android may require the user to grant this from system settings after foreground location is granted; use `openSettings()` if the permission remains denied. Leave `backgroundLocation` unset or `false` if your app does not have Google Play approval for Android background location.

If your app forwards location updates to a server in real time, be aware that after 5 minutes in the background Android will throttle HTTP requests initiated from the WebView. The solution is to use a native HTTP plugin such as [CapacitorHttp](https://capacitorjs.com/docs/apis/http). See https://github.com/capacitor-community/background-geolocation/issues/14.

Configuration specific to Android can be made in `strings.xml`:
```xml
<resources>
    <!--
        The channel name for the background notification. This will be visible
        when the user presses & holds the notification. It defaults to
        "Background Tracking".
    -->
    <string name="capacitor_background_geolocation_notification_channel_name">
        Background Tracking
    </string>

    <!--
        The icon to use for the background notification. Note the absence of a
        leading "@". It defaults to "mipmap/ic_launcher", the app's launch icon.

        If a raster image is used to generate the icon (as opposed to a vector
        image), it must have a transparent background. To make sure your image
        is compatible, select "Notification Icons" as the Icon Type when
        creating the image asset in Android Studio.

        An incompatible image asset will cause the notification to misbehave in
        a few telling ways, even if the icon appears correctly:

          - The notification may be dismissable by the user when it should not
            be.
          - Tapping the notification may open the settings, not the app.
          - The notification text may be incorrect.
    -->
    <string name="capacitor_background_geolocation_notification_icon">
        drawable/ic_tracking
    </string>

    <!--
        The color of the notification as a string parseable by
        android.graphics.Color.parseColor. Optional.
    -->
    <string name="capacitor_background_geolocation_notification_color">
        yellow
    </string>
</resources>

```

## Migrating from v8 to v9

v9 of `@capgo/background-geolocation` targets Capacitor 9. Update Capacitor and this plugin together, then sync the native projects:

```bash
npm install @capacitor/core@^9.0.0 @capacitor/cli@^9.0.0 @capacitor/ios@^9.0.0 @capacitor/android@^9.0.0 @capgo/background-geolocation@^9.0.0
npx cap sync
```

Capacitor 9 needs Node.js 24+, iOS 16+ (Xcode 27) and Android minSdk 26 / compileSdk 37. Follow the official [Capacitor 9 update guide](https://capacitorjs.com/docs/updating/9-0) for the app side changes.

No plugin API was removed: the JavaScript API of v9 is the same as v8.

<a id="api"></a>

## Capacitor Background Geolocation plugin API

<docgen-index>

* [`start(...)`](#start)
* [`stop()`](#stop)
* [`updateHeaders(...)`](#updateheaders)
* [`clearGeofenceQueue()`](#cleargeofencequeue)
* [`openSettings()`](#opensettings)
* [`setPlannedRoute(...)`](#setplannedroute)
* [`setupGeofencing(...)`](#setupgeofencing)
* [`addGeofence(...)`](#addgeofence)
* [`removeGeofence(...)`](#removegeofence)
* [`removeAllGeofences()`](#removeallgeofences)
* [`getMonitoredGeofences()`](#getmonitoredgeofences)
* [`getLocationLog(...)`](#getlocationlog)
* [`clearLocationLog(...)`](#clearlocationlog)
* [`addListener('geofenceTransition', ...)`](#addlistenergeofencetransition-)
* [`addListener('geofenceError', ...)`](#addlistenergeofenceerror-)
* [`checkPermissions()`](#checkpermissions)
* [`requestPermissions(...)`](#requestpermissions)
* [`getPluginVersion()`](#getpluginversion)
* [Interfaces](#interfaces)
* [Type Aliases](#type-aliases)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

Main plugin interface for background geolocation functionality.
Provides methods to manage location updates and access device settings.

### start(...)

```typescript
start(options: StartOptions, callback: (position?: Location | undefined, error?: CallbackError | undefined) => void) => Promise<void>
```

To start listening for changes in the device's location, call this method.
A Promise is returned to indicate that it finished the call. The callback will be called every time a new location
is available, or if there was an error when calling this method. Don't rely on promise rejection for this.

| Param          | Type                                                                                                                      | Description                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **`options`**  | <code><a href="#startoptions">StartOptions</a></code>                                                                     | The configuration options                                                         |
| **`callback`** | <code>(position?: <a href="#location">Location</a>, error?: <a href="#callbackerror">CallbackError</a>) =&gt; void</code> | The callback function invoked when a new location is available or an error occurs |

**Since:** 7.0.9

--------------------


### stop()

```typescript
stop() => Promise<void>
```

Stops location updates.

**Since:** 7.0.9

--------------------


### updateHeaders(...)

```typescript
updateHeaders(options: UpdateHeadersOptions) => Promise<void>
```

Replaces HTTP headers used by native POSTs without restarting tracking.

Use this when an access token expires while `url` delivery is active.
Headers apply to the running location watcher and to geofence setup when
those features have a configured `url`.

| Param         | Type                                                                  | Description             |
| ------------- | --------------------------------------------------------------------- | ----------------------- |
| **`options`** | <code><a href="#updateheadersoptions">UpdateHeadersOptions</a></code> | The replacement headers |

**Since:** 8.3.3

--------------------


### clearGeofenceQueue()

```typescript
clearGeofenceQueue() => Promise<void>
```

Drops geofence transitions queued for a native POST and not yet sent.

Queued transitions go out with the `headers` in place when they are sent,
so call this when the user signs out, or before another account's
credentials are given to {@link BackgroundGeolocationPlugin.updateHeaders}
or {@link BackgroundGeolocationPlugin.setupGeofencing}. The queue is also
emptied when `setupGeofencing` is given a different `url`. On web there is
no queue and this resolves at once.

**Since:** 8.6.0

--------------------


### openSettings()

```typescript
openSettings() => Promise<void>
```

Opens the device's location settings page.
Useful for directing users to enable location services or adjust permissions.

**Since:** 7.0.0

--------------------


### setPlannedRoute(...)

```typescript
setPlannedRoute(options: SetPlannedRouteOptions) => Promise<void>
```

Plays a sound file when the user deviates from the planned route.
This should be used to play a sound (in the background too, only for native).

| Param         | Type                                                                      | Description                                              |
| ------------- | ------------------------------------------------------------------------- | -------------------------------------------------------- |
| **`options`** | <code><a href="#setplannedrouteoptions">SetPlannedRouteOptions</a></code> | The options for setting the planned route and sound file |

**Since:** 7.0.11

--------------------


### setupGeofencing(...)

```typescript
setupGeofencing(options: GeofenceSetupOptions) => Promise<void>
```

Configures native geofence transition handling.

Call this before adding geofences when you need default entry/exit settings
or native background POSTs. Android background POSTs require
`backgroundLocation: true`.

| Param         | Type                                                                  | Description                        |
| ------------- | --------------------------------------------------------------------- | ---------------------------------- |
| **`options`** | <code><a href="#geofencesetupoptions">GeofenceSetupOptions</a></code> | The geofence configuration options |

**Since:** 8.0.30

--------------------


### addGeofence(...)

```typescript
addGeofence(options: AddGeofenceOptions) => Promise<void>
```

Starts monitoring a circular native geofence.

| Param         | Type                                                              | Description                 |
| ------------- | ----------------------------------------------------------------- | --------------------------- |
| **`options`** | <code><a href="#addgeofenceoptions">AddGeofenceOptions</a></code> | The geofence region options |

**Since:** 8.0.30

--------------------


### removeGeofence(...)

```typescript
removeGeofence(options: RemoveGeofenceOptions) => Promise<void>
```

Stops monitoring one geofence.

| Param         | Type                                                                    | Description             |
| ------------- | ----------------------------------------------------------------------- | ----------------------- |
| **`options`** | <code><a href="#removegeofenceoptions">RemoveGeofenceOptions</a></code> | The geofence identifier |

**Since:** 8.0.30

--------------------


### removeAllGeofences()

```typescript
removeAllGeofences() => Promise<void>
```

Stops monitoring every geofence registered by this plugin.

**Since:** 8.0.30

--------------------


### getMonitoredGeofences()

```typescript
getMonitoredGeofences() => Promise<MonitoredGeofencesResult>
```

Lists the geofence identifiers currently monitored by this plugin.

**Returns:** <code>Promise&lt;<a href="#monitoredgeofencesresult">MonitoredGeofencesResult</a>&gt;</code>

**Since:** 8.0.30

--------------------


### getLocationLog(...)

```typescript
getLocationLog(options?: GetLocationLogOptions | undefined) => Promise<LocationLogResult>
```

Reads the locations kept by {@link <a href="#startoptions">StartOptions.locationLog</a>}, whether or
not tracking is running. Nothing is kept on the web, so the result is
empty there.

| Param         | Type                                                                    | Description                      |
| ------------- | ----------------------------------------------------------------------- | -------------------------------- |
| **`options`** | <code><a href="#getlocationlogoptions">GetLocationLogOptions</a></code> | Paging for the entries to return |

**Returns:** <code>Promise&lt;<a href="#locationlogresult">LocationLogResult</a>&gt;</code>

**Since:** 8.5.0

--------------------


### clearLocationLog(...)

```typescript
clearLocationLog(options?: ClearLocationLogOptions | undefined) => Promise<void>
```

Removes entries from the location log, for example once they have been
read or uploaded.

| Param         | Type                                                                        | Description             |
| ------------- | --------------------------------------------------------------------------- | ----------------------- |
| **`options`** | <code><a href="#clearlocationlogoptions">ClearLocationLogOptions</a></code> | Which entries to remove |

**Since:** 8.5.0

--------------------


### addListener('geofenceTransition', ...)

```typescript
addListener(eventName: 'geofenceTransition', listenerFunc: (event: GeofenceTransitionEvent) => void) => Promise<PluginListenerHandle>
```

Listens for geofence enter/exit transitions while the WebView is alive.

Native `url` delivery configured through `setupGeofencing` is used for
background-safe delivery.

| Param              | Type                                                                                            |
| ------------------ | ----------------------------------------------------------------------------------------------- |
| **`eventName`**    | <code>'geofenceTransition'</code>                                                               |
| **`listenerFunc`** | <code>(event: <a href="#geofencetransitionevent">GeofenceTransitionEvent</a>) =&gt; void</code> |

**Returns:** <code>Promise&lt;<a href="#pluginlistenerhandle">PluginListenerHandle</a>&gt;</code>

**Since:** 8.0.30

--------------------


### addListener('geofenceError', ...)

```typescript
addListener(eventName: 'geofenceError', listenerFunc: (event: GeofenceErrorEvent) => void) => Promise<PluginListenerHandle>
```

Listens for native geofence monitoring errors while the WebView is alive.

| Param              | Type                                                                                  |
| ------------------ | ------------------------------------------------------------------------------------- |
| **`eventName`**    | <code>'geofenceError'</code>                                                          |
| **`listenerFunc`** | <code>(event: <a href="#geofenceerrorevent">GeofenceErrorEvent</a>) =&gt; void</code> |

**Returns:** <code>Promise&lt;<a href="#pluginlistenerhandle">PluginListenerHandle</a>&gt;</code>

**Since:** 8.0.30

--------------------


### checkPermissions()

```typescript
checkPermissions() => Promise<BackgroundGeolocationPermissionStatus>
```

Read current location authorization without prompting or side effects.

On iOS this maps `CLAuthorizationStatus` so you can distinguish Always from
While Using App. On Android this reports foreground location,
`ACCESS_BACKGROUND_LOCATION`, and notification permission where relevant.

**Returns:** <code>Promise&lt;<a href="#backgroundgeolocationpermissionstatus">BackgroundGeolocationPermissionStatus</a>&gt;</code>

**Since:** 8.0.43

--------------------


### requestPermissions(...)

```typescript
requestPermissions(options?: RequestBackgroundGeolocationPermissionsOptions | undefined) => Promise<BackgroundGeolocationPermissionStatus>
```

Request location-related permissions from the user.

Prefer {@link BackgroundGeolocationPlugin.checkPermissions} for read-only
status in settings screens. Call this only when the user has opted in.

| Param         | Type                                                                                                                      | Description                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| **`options`** | <code><a href="#requestbackgroundgeolocationpermissionsoptions">RequestBackgroundGeolocationPermissionsOptions</a></code> | Optional subset of permissions to request |

**Returns:** <code>Promise&lt;<a href="#backgroundgeolocationpermissionstatus">BackgroundGeolocationPermissionStatus</a>&gt;</code>

**Since:** 8.0.43

--------------------


### getPluginVersion()

```typescript
getPluginVersion() => Promise<{ version: string; }>
```

Get the native Capacitor plugin version

**Returns:** <code>Promise&lt;{ version: string; }&gt;</code>

--------------------


### Interfaces


#### StartOptions

The options for configuring for location updates.

| Prop                        | Type                                                            | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Default                            | Since |
| --------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ----- |
| **`backgroundMessage`**     | <code>string</code>                                             | If the "backgroundMessage" option is defined, the plugin will provide location updates whether the app is in the background or the foreground. If it is not defined, location updates are only guaranteed in the foreground. This is true on both platforms. On Android, a notification must be shown to continue receiving location updates in the background. This option specifies the text of that notification.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |                                    | 7.0.9 |
| **`backgroundTitle`**       | <code>string</code>                                             | The title of the notification mentioned above.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | <code>"Using your location"</code> | 7.0.9 |
| **`requestPermissions`**    | <code>boolean</code>                                            | Whether permissions should be requested from the user automatically, if they are not already granted.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | <code>true</code>                  | 7.0.9 |
| **`stale`**                 | <code>boolean</code>                                            | If "true", stale locations may be delivered while the device obtains a GPS fix. You are responsible for checking the "time" property. If "false", locations are guaranteed to be up to date.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | <code>false</code>                 | 7.0.9 |
| **`distanceFilter`**        | <code>number</code>                                             | The distance in meters that the device must move before a new location update is triggered. This is used to filter out small movements and reduce the number of updates. A non-zero value suppresses updates while the device is stationary (for example a parked vehicle). Use {@link <a href="#startoptions">StartOptions.minIntervalMs</a>} when you need a lower update rate but still want periodic points without movement.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | <code>0</code>                     | 7.0.9 |
| **`url`**                   | <code>string</code>                                             | When set, each location update is additionally delivered by POSTing it as JSON to this URL directly from native code, in parallel with the JavaScript callback. The request body matches the <a href="#location">`Location`</a> object, plus an extra `"source": "native"` field so the server can tell native POSTs apart from updates forwarded by the JavaScript layer. Native delivery does not depend on the WebView. On Android, the foreground service is kept alive and restarted by the system (`START_STICKY`), so location POSTs continue even after the user swipes the app away from the recents list and its process is killed. On iOS, locations are POSTed natively for as long as the system keeps the app running; iOS itself stops location updates when the user terminates the app (an OS restriction: iOS has no equivalent of Android's restartable foreground service). Delivery is best-effort: there is no on-disk queue and no automatic retry. Failed POSTs are logged and dropped. A flaky network can delay in-flight requests, but points are not persisted across process death. Set {@link <a href="#startoptions">StartOptions.locationLog</a>} to keep every location on the device. |                                    | 8.2.0 |
| **`headers`**               | <code><a href="#record">Record</a>&lt;string, string&gt;</code> | Extra HTTP headers for the native POST described by {@link <a href="#startoptions">StartOptions.url</a>}. Ignored when `url` is not set. On Android these headers are persisted next to `url` so a sticky service restart can keep authenticating. Prefer a narrowly scoped, long-lived token for this path, or call {@link BackgroundGeolocationPlugin.updateHeaders} when credentials rotate. On iOS location headers stay in memory for the tracking session.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |                                    | 8.3.3 |
| **`minIntervalMs`**         | <code>number</code>                                             | Minimum interval between native location POSTs, in milliseconds. `0` or unset keeps the current behaviour (every provider update). Applied as the Android `requestLocationUpdates` interval (advisory) and as a hard gate immediately before each native POST on both platforms. A point older than the last one sent still passes through (late update, not a faster one). Note: a non-zero {@link <a href="#startoptions">StartOptions.distanceFilter</a>} suppresses updates while the device is stationary, so it cannot substitute for a time interval when you still need periodic parked-vehicle heartbeats.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | <code>0</code>                     | 8.3.3 |
| **`networkFallback`**       | <code>boolean</code>                                            | Android only - has no effect on iOS. Whether to fall back to `NETWORK_PROVIDER` (cell/Wi-Fi based location) when `GPS_PROVIDER` has not delivered a fix recently. GPS can go quiet for extended periods when the app is backgrounded, the screen is locked, or the device has weak sky visibility (indoors, dense urban areas); the network fallback fills those gaps with a coarser, but far more reliably delivered, fix. GPS always takes priority: a network fix is only used once GPS has been silent for 20+ seconds, and is dropped if its reported accuracy is worse than 300m or unreported. Defaults to `false`, so existing GPS-only accuracy characteristics are unchanged unless you opt in.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | <code>false</code>                 | 8.5.0 |
| **`locationLog`**           | <code>boolean</code>                                            | Whether every location is also added to a log file on the device. The file is written from native code, so it keeps recording while the WebView is suspended, and it survives `stop()`, app restarts and reboots. It is left out of device backups. Read it with {@link BackgroundGeolocationPlugin.getLocationLog}. Tracking, and the log with it, ends when the app is closed, except on Android with {@link <a href="#startoptions">StartOptions.url</a>} set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | <code>false</code>                 | 8.5.0 |
| **`locationLogMaxEntries`** | <code>number</code>                                             | How many locations the location log holds. Once it is full, the oldest tenth is removed. A location takes about 200 bytes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | <code>100000</code>                | 8.5.0 |
| **`locationLogSqlite`**     | <code>boolean</code>                                            | Use the optional SQLite location log backend instead of the default file log. Requires `plugins.BackgroundGeolocation.locationLogSqlite: true` in `capacitor.config` and `npx cap sync` so native SQLite code is included.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | <code>false</code>                 | 8.5.0 |


#### Location

Represents a geographical location with various attributes.
Contains all the standard location properties returned by GPS/network providers.

| Prop                   | Type                        | Description                                                                                                                            | Since |
| ---------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| **`latitude`**         | <code>number</code>         | Latitude in degrees. Range: -90.0 to +90.0                                                                                             | 7.0.0 |
| **`longitude`**        | <code>number</code>         | Longitude in degrees. Range: -180.0 to +180.0                                                                                          | 7.0.0 |
| **`accuracy`**         | <code>number</code>         | Radius of horizontal uncertainty in metres, with 68% confidence. Lower values indicate more accurate location.                         | 7.0.0 |
| **`altitude`**         | <code>number \| null</code> | Metres above sea level (or null if not available).                                                                                     | 7.0.0 |
| **`altitudeAccuracy`** | <code>number \| null</code> | Vertical uncertainty in metres, with 68% confidence (or null if not available).                                                        | 7.0.0 |
| **`simulated`**        | <code>boolean</code>        | `true` if the location was simulated by software, rather than GPS. Useful for detecting mock locations in development or testing.      | 7.0.0 |
| **`bearing`**          | <code>number \| null</code> | Deviation from true north in degrees (or null if not available). Range: 0.0 to 360.0                                                   | 7.0.0 |
| **`speed`**            | <code>number \| null</code> | Speed in metres per second (or null if not available).                                                                                 | 7.0.0 |
| **`time`**             | <code>number \| null</code> | Time the location was produced, in milliseconds since the unix epoch. Use this to check if a location is stale when using stale: true. | 7.0.0 |


#### CallbackError

Error object that may be passed to the location start callback.
Extends the standard Error with optional error codes.

| Prop       | Type                | Description                                           | Since |
| ---------- | ------------------- | ----------------------------------------------------- | ----- |
| **`code`** | <code>string</code> | Optional error code for more specific error handling. | 7.0.0 |


#### UpdateHeadersOptions

Options for {@link BackgroundGeolocationPlugin.updateHeaders}.

| Prop          | Type                                                            | Description                                                                                                                                                                                                 | Since |
| ------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| **`headers`** | <code><a href="#record">Record</a>&lt;string, string&gt;</code> | Replacement HTTP headers for native POSTs configured via `url`. Applies to an active location watcher and to geofence setup when those features have a `url`. Pass an empty object to clear custom headers. | 8.3.3 |


#### SetPlannedRouteOptions

| Prop            | Type                            | Description                                                                                                                                                                                                                                        | Default         | Since  |
| --------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ------ |
| **`soundFile`** | <code>string</code>             | The name of the sound file to play. Must be a valid sound relative path in the app's public folder to work for both web and native platforms. There's no need to include the public folder in the path.                                            |                 | 7.0.10 |
| **`route`**     | <code>[number, number][]</code> | The planned route as an array of longitude and latitude pairs. Each pair represents a point on the route. This is used to define a route that the user can follow. The route is used to play a sound when the user deviates from it.               |                 | 7.0.11 |
| **`distance`**  | <code>number</code>             | The distance in meters that the user must deviate from the planned route to trigger the sound. This is used to determine how far off the route the user can be before the sound is played. If not specified, a default value of 50 meters is used. | <code>50</code> | 7.0.11 |


#### GeofenceSetupOptions

Options for configuring native geofence transition handling.

When `url` is provided, native code can send a JSON `POST` whenever a
monitored region is entered or exited. Android background POST delivery
requires `backgroundLocation: true`.

| Prop                     | Type                                                             | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Default            | Since  |
| ------------------------ | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ------ |
| **`url`**                | <code>string</code>                                              | Endpoint that receives geofence transition payloads. On Android, native background POST delivery requires `backgroundLocation: true`. WorkManager retries every POST that does not get a 2xx response. On iOS, transitions are posted by native code whether or not the WebView is running, including when iOS relaunches a terminated app for a region crossing, provided the app calls `GeofenceRelay.shared.start()` from its app delegate (see the README). Each transition is queued on disk and sent in order. A POST that fails for lack of network, with a 5xx, a 408 or a 429, or with a 401 or 403 (a lapsed token that {@link BackgroundGeolocationPlugin.updateHeaders} can replace) is retried; any other response removes it from the queue. The queue keeps the newest 100 transitions, none older than seven days, and is emptied when `url` changes or {@link BackgroundGeolocationPlugin.clearGeofenceQueue} is called. Android drops queued transitions in the same two cases. |                    | 8.0.30 |
| **`headers`**            | <code><a href="#record">Record</a>&lt;string, string&gt;</code>  | Extra HTTP headers for the native POST described by {@link <a href="#geofencesetupoptions">GeofenceSetupOptions.url</a>}. Ignored when `url` is not set. Headers are persisted with the geofence setup so transitions that fire after process restart can still authenticate. Prefer a narrowly scoped token, or call {@link BackgroundGeolocationPlugin.updateHeaders} when credentials rotate.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |                    | 8.3.3  |
| **`notifyOnEntry`**      | <code>boolean</code>                                             | Whether entry transitions should be monitored.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | <code>true</code>  | 8.0.30 |
| **`notifyOnExit`**       | <code>boolean</code>                                             | Whether exit transitions should be monitored.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | <code>true</code>  | 8.0.30 |
| **`payload`**            | <code><a href="#record">Record</a>&lt;string, unknown&gt;</code> | Base JSON payload merged into every native transition POST and listener event.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |                    | 8.0.30 |
| **`requestPermissions`** | <code>boolean</code>                                             | Whether the plugin should request the native location permission needed for geofencing. iOS geofencing needs Always location authorization. Android geofencing requests foreground location by default. Android background location is only requested when `backgroundLocation` is enabled.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | <code>true</code>  | 8.0.30 |
| **`backgroundLocation`** | <code>boolean</code>                                             | Whether Android geofencing should opt into background location permission. The plugin does not add `ACCESS_BACKGROUND_LOCATION` to your app manifest. Leave this disabled if your app does not have Google Play approval for Android background location. Enable it only after adding `ACCESS_BACKGROUND_LOCATION` to your app manifest and when you need Android geofence transitions while the app is in the background. This option only affects Android. Android versions below 10 do not request an extra background-location runtime permission, but the option still gates native Android background geofence delivery.                                                                                                                                                                                                                                                                                                                                                                    | <code>false</code> | 8.0.34 |


#### AddGeofenceOptions

A circular geofence region.

| Prop                | Type                                                             | Description                                              | Default         | Since  |
| ------------------- | ---------------------------------------------------------------- | -------------------------------------------------------- | --------------- | ------ |
| **`latitude`**      | <code>number</code>                                              | Latitude in degrees for the region center.               |                 | 8.0.30 |
| **`longitude`**     | <code>number</code>                                              | Longitude in degrees for the region center.              |                 | 8.0.30 |
| **`radius`**        | <code>number</code>                                              | Region radius in meters.                                 | <code>50</code> | 8.0.30 |
| **`identifier`**    | <code>string</code>                                              | Stable identifier for the geofence.                      |                 | 8.0.30 |
| **`notifyOnEntry`** | <code>boolean</code>                                             | Overrides the setup-level entry setting for this region. |                 | 8.0.30 |
| **`notifyOnExit`**  | <code>boolean</code>                                             | Overrides the setup-level exit setting for this region.  |                 | 8.0.30 |
| **`payload`**       | <code><a href="#record">Record</a>&lt;string, unknown&gt;</code> | Region-specific payload merged over the setup payload.   |                 | 8.0.30 |


#### RemoveGeofenceOptions

Options for removing a monitored geofence.

| Prop             | Type                | Description                         | Since  |
| ---------------- | ------------------- | ----------------------------------- | ------ |
| **`identifier`** | <code>string</code> | Identifier passed to `addGeofence`. | 8.0.30 |


#### MonitoredGeofencesResult

Result returned when listing monitored geofences.

| Prop          | Type                  | Description                                                       | Since  |
| ------------- | --------------------- | ----------------------------------------------------------------- | ------ |
| **`regions`** | <code>string[]</code> | Identifiers for all geofences currently monitored by this plugin. | 8.0.30 |


#### LocationLogResult

Result returned by {@link BackgroundGeolocationPlugin.getLocationLog}.

| Prop          | Type                            | Description                | Since |
| ------------- | ------------------------------- | -------------------------- | ----- |
| **`entries`** | <code>LocationLogEntry[]</code> | The entries, oldest first. | 8.5.0 |


#### LocationLogEntry

A location kept in the location log.

| Prop             | Type                                         | Description                                                                                                                                                                                                                                                                                      | Since |
| ---------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----- |
| **`id`**         | <code>number</code>                          | Identifier of the entry. Identifiers increase with every location and are never reused, so the last one read works as a cursor for {@link <a href="#getlocationlogoptions">GetLocationLogOptions.afterId</a>} and {@link <a href="#clearlocationlogoptions">ClearLocationLogOptions.upToId</a>}. | 8.5.0 |
| **`status`**     | <code>'pending' \| 'sent' \| 'failed'</code> | Delivery status when using the SQLite location log backend.                                                                                                                                                                                                                                      | 8.5.0 |
| **`httpStatus`** | <code>number \| null</code>                  | HTTP status from the native POST when `status` is `sent` or `failed`.                                                                                                                                                                                                                            | 8.5.0 |
| **`error`**      | <code>string \| null</code>                  | Error message when `status` is `failed`.                                                                                                                                                                                                                                                         | 8.5.0 |


#### GetLocationLogOptions

Options for {@link BackgroundGeolocationPlugin.getLocationLog}.

| Prop          | Type                | Description                                                                                                                      | Default           | Since |
| ------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ----- |
| **`afterId`** | <code>number</code> | Only return entries with an `id` greater than this one.                                                                          |                   | 8.5.0 |
| **`limit`**   | <code>number</code> | Maximum number of entries to return, up to 10000. Call again with `afterId` set to the last `id` received to read the next page. | <code>1000</code> | 8.5.0 |


#### ClearLocationLogOptions

Options for {@link BackgroundGeolocationPlugin.clearLocationLog}.

| Prop         | Type                | Description                                                                                               | Since |
| ------------ | ------------------- | --------------------------------------------------------------------------------------------------------- | ----- |
| **`upToId`** | <code>number</code> | Only remove entries with an `id` up to and including this one. Every entry is removed when it is not set. | 8.5.0 |


#### PluginListenerHandle

| Prop         | Type                                      |
| ------------ | ----------------------------------------- |
| **`remove`** | <code>() =&gt; Promise&lt;void&gt;</code> |


#### GeofenceTransitionEvent

Event emitted when a monitored geofence is entered or exited.

The same data is also sent to the configured `url`, when one is set.

| Prop             | Type                                                             | Description                                                                                                                                                                                                                                                                                                                                                                                                                                         | Since  |
| ---------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| **`identifier`** | <code>string</code>                                              | Identifier of the geofence that changed state.                                                                                                                                                                                                                                                                                                                                                                                                      | 8.0.30 |
| **`transition`** | <code>'enter' \| 'exit'</code>                                   | Transition name.                                                                                                                                                                                                                                                                                                                                                                                                                                    | 8.0.30 |
| **`enter`**      | <code>boolean</code>                                             | `true` for entry transitions, `false` for exit transitions.                                                                                                                                                                                                                                                                                                                                                                                         | 8.0.30 |
| **`latitude`**   | <code>number</code>                                              | Latitude in degrees for the monitored region center, when available.                                                                                                                                                                                                                                                                                                                                                                                | 8.0.30 |
| **`longitude`**  | <code>number</code>                                              | Longitude in degrees for the monitored region center, when available.                                                                                                                                                                                                                                                                                                                                                                               | 8.0.30 |
| **`radius`**     | <code>number</code>                                              | Region radius in meters, when available.                                                                                                                                                                                                                                                                                                                                                                                                            | 8.0.30 |
| **`payload`**    | <code><a href="#record">Record</a>&lt;string, unknown&gt;</code> | Merged setup and region payload.                                                                                                                                                                                                                                                                                                                                                                                                                    | 8.0.30 |
| **`time`**       | <code>number</code>                                              | When the phone detected the transition, in milliseconds since the epoch. On Android, the time of the location fix that triggered it; on iOS, when iOS delivered the region event, which can follow the crossing by seconds or minutes; on web, the time of the position that crossed. A transition POSTed natively can be sent well after this, once the network or the app comes back, so the receiver should read this rather than its own clock. | 8.6.0  |


#### GeofenceErrorEvent

Event emitted when native geofence monitoring fails.

| Prop             | Type                | Description                                                          | Since  |
| ---------------- | ------------------- | -------------------------------------------------------------------- | ------ |
| **`identifier`** | <code>string</code> | Identifier of the geofence that failed, when native APIs provide it. | 8.0.30 |
| **`code`**       | <code>number</code> | Native platform error code.                                          | 8.0.30 |
| **`message`**    | <code>string</code> | Native platform error message.                                       | 8.0.30 |
| **`domain`**     | <code>string</code> | Native error domain, when available.                                 | 8.0.30 |


#### BackgroundGeolocationPermissionStatus

Permission map returned by {@link BackgroundGeolocationPlugin.checkPermissions}
and {@link BackgroundGeolocationPlugin.requestPermissions}.

Use `checkPermissions()` to read authorization without prompting. Use
`requestPermissions()` when you intentionally want to show the system dialog.
Pair `@capacitor/geolocation` for foreground location and this plugin for
background / Always authorization.

| Prop                     | Type                                                                                            | Description                                                                                                                                                   | Since  |
| ------------------------ | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| **`location`**           | <code><a href="#permissionstate">PermissionState</a></code>                                     | Foreground location permission.                                                                                                                               | 8.0.43 |
| **`backgroundLocation`** | <code><a href="#backgroundlocationpermissionstate">BackgroundLocationPermissionState</a></code> | Background / Always location authorization. On iOS, `when_in_use` means While Using App only and `granted` / `always` means Always authorization was granted. | 8.0.43 |
| **`notification`**       | <code><a href="#permissionstate">PermissionState</a></code>                                     | Android foreground-service notification permission (API 33+).                                                                                                 | 8.0.43 |


#### RequestBackgroundGeolocationPermissionsOptions

Options for {@link BackgroundGeolocationPlugin.requestPermissions}.

| Prop              | Type                                                                  | Description                                                              | Since  |
| ----------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------ |
| **`permissions`** | <code>('location' \| 'backgroundLocation' \| 'notification')[]</code> | Subset of permissions to request. Defaults to all supported permissions. | 8.0.43 |


### Type Aliases


#### Record

Construct a type with a set of properties K of type T

<code>{ [P in K]: T; }</code>


#### PermissionState

<code>'prompt' | 'prompt-with-rationale' | 'granted' | 'denied'</code>


#### BackgroundLocationPermissionState

Background location authorization on iOS distinguishes Always from While Using.
On Android this field uses standard {@link <a href="#permissionstate">PermissionState</a>} values.

<code><a href="#permissionstate">PermissionState</a> | 'when_in_use' | 'always'</code>

</docgen-api>
