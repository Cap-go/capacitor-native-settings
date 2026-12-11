# @capgo/capacitor-native-settings

<a href="https://capgo.app/?ref=plugin_native_settings"><img src="https://capgo.app/readme-banner.svg?repo=Cap-go/capacitor-native-settings" alt="Capgo - Build Capacitor apps with AI, ship updates instantly" /></a>

<div align="center">
  <p><b>Capgo</b>: push fixes to your Capacitor users in minutes, build signed iOS and Android apps without a Mac, and roll back in one click.</p>
  <h2><a href="https://capgo.app/register/?ref=plugin_native_settings">➡️ Get started for free</a></h2>
  <p>14-day unlimited free trial. No credit card required</p>
</div>

> 🤖 **Building with an AI coding agent?** Install [Capgo skills](https://capgo.app/skills/?ref=plugin_native_settings) so Claude Code, Codex, Cursor, Copilot, or Gemini CLI know how to install and use `@capgo/capacitor-native-settings` in your Capacitor app: `npx skills add Cap-go/capgo-skills`. Then ask your agent: *"Add @capgo/capacitor-native-settings to my Capacitor app and wire it up."* [Agent setup guides](https://capgo.app/agents/?ref=plugin_native_settings) · [Hosted MCP](https://capgo.app/docs/ai/mcp/?ref=plugin_native_settings)

Capacitor plugin for opening native iOS and Android system settings screens with full TypeScript types.

## Built and maintained with AI

We build, improve and fix our plugins with heavy use of AI, so issues usually get fixed in under a day and pull requests get feedback the same day. A human still reviews, tests and merges 50+ pull requests daily.

- Most plugin issues get a fix pull request the same day, often within a couple of hours, and are usually resolved in one to two days.
- Every pull request goes through our AI review system, usually within minutes.
- Our AI pre-checks tests, code review, conventions and security, then a human reviews, tests and merges.
- A human, Martin, reviews, tests and merges 50+ pull requests every day.
- In the last 90 days, 95% of plugin issues were resolved.

[Learn more about how we build with AI](https://capgo.app/docs/plugins/ai-engineering/)

## Features

- **Cross-platform API** (`open`, `openAndroid`, `openIOS`, `getPluginVersion`) with full TypeScript enums (`AndroidSettings`, `IOSSettings`).
- **47 Android system settings screens** mapped directly to `android.provider.Settings.ACTION_*` intents, including package-scoped actions (`ACTION_APPLICATION_DETAILS_SETTINGS`, `ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`, `ACTION_APP_NOTIFICATION_SETTINGS`) with graceful fallback when a device cannot resolve a specific screen.
- **App Store-safe iOS implementation** using only Apple's public `UIApplication.openSettingsURLString` and `UIApplication.openNotificationSettingsURLString` (iOS 16+) constants—zero private `App-Prefs:` URL schemes and zero App Store Guideline 2.5.2 dynamic dispatch risk.
- **Clean drop-in replacement** for `capacitor-native-settings` built for Capacitor 9, SwiftPM + CocoaPods, and Kotlin.

## Compatibility

| Plugin version | Capacitor compatibility | Maintained |
| -------------- | ----------------------- | ---------- |
| v9.\*.\*       | v9.\*.\*                | ✅         |
| v8.\*.\*       | v8.\*.\*                | On demand  |
| v7.\*.\*       | v7.\*.\*                | On demand  |
| v6.\*.\*       | v6.\*.\*                | On demand  |

## Install

You can use our AI-Assisted Setup to install the plugin. Add the Capgo skills to your AI tool using the following command:

```bash
npx skills add https://github.com/cap-go/capacitor-skills --skill capacitor-plugins
```

Then use the following prompt:

```text
Use the `capacitor-plugins` skill from `cap-go/capacitor-skills` to install the `@capgo/capacitor-native-settings` plugin in my project.
```

If you prefer manual setup, install the plugin and sync your native projects:

```bash
npm install @capgo/capacitor-native-settings
npx cap sync
```

Or with Bun:

```bash
bun add @capgo/capacitor-native-settings
bunx cap sync
```

## Migrating from `capacitor-native-settings`

`@capgo/capacitor-native-settings` is designed as a drop-in upgrade over `capacitor-native-settings` for Capacitor 9 apps:

1. Swap the package dependency:

```bash
npm uninstall capacitor-native-settings
npm install @capgo/capacitor-native-settings
npx cap sync
```

2. Update your import path:

```diff
- import { AndroidSettings, IOSSettings, NativeSettings } from 'capacitor-native-settings';
+ import { AndroidSettings, IOSSettings, NativeSettings } from '@capgo/capacitor-native-settings';
```

All existing `NativeSettings.open(...)`, `NativeSettings.openAndroid(...)`, `NativeSettings.openIOS(...)`, `AndroidSettings`, and `IOSSettings` calls continue to work with the same method signatures and enum keys.

## Usage

### Open settings cross-platform

```typescript
import { AndroidSettings, IOSSettings, NativeSettings } from '@capgo/capacitor-native-settings';

// Open app notification settings on both Android and iOS (iOS 16+)
const { status } = await NativeSettings.open({
  optionAndroid: AndroidSettings.AppNotification,
  optionIOS: IOSSettings.AppNotification,
});

console.log('Settings opened:', status);
```

### Open Android-specific settings

```typescript
import { AndroidSettings, NativeSettings } from '@capgo/capacitor-native-settings';

await NativeSettings.openAndroid({
  option: AndroidSettings.Wifi,
});
```

### Open iOS-specific settings

```typescript
import { IOSSettings, NativeSettings } from '@capgo/capacitor-native-settings';

await NativeSettings.openIOS({
  option: IOSSettings.App,
});
```

## Platform Notes

### iOS (App Store Review Safety)

Apple App Review only documents and guarantees two public settings URL constants:

- `UIApplication.openSettingsURLString` (`IOSSettings.App`) — opens your app's page in the iOS Settings app.
- `UIApplication.openNotificationSettingsURLString` (`IOSSettings.AppNotification`, iOS 16+) — opens your app's notification settings directly.

Private `App-Prefs:` URL schemes are undocumented and routinely cause App Store rejections. For full API compatibility with `capacitor-native-settings` and zero App Store rejection risk, all other `IOSSettings` enum values are accepted and automatically fall back safely to `UIApplication.openSettingsURLString`.

### Android

Every `AndroidSettings` enum value maps to its corresponding `android.provider.Settings.ACTION_*` intent:

- `AndroidSettings.ApplicationDetails` attaches `Uri.fromParts("package", packageName, null)` to `Settings.ACTION_APPLICATION_DETAILS_SETTINGS`.
- `AndroidSettings.AppNotification` attaches `Settings.EXTRA_APP_PACKAGE` to `Settings.ACTION_APP_NOTIFICATION_SETTINGS` (falling back to `ACTION_APPLICATION_DETAILS_SETTINGS` if unavailable).
- `AndroidSettings.BatteryOptimization` launches `Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` with the app's package URI when your manifest declares `android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`, and otherwise opens `Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS`.
- If a specific OEM or Android version cannot resolve the requested settings activity, the plugin falls back gracefully (e.g. `ACTION_NFC_SETTINGS`, `ACTION_SECURITY_SETTINGS`, or `ACTION_SETTINGS`) and returns `{ status: false }` if no activity can handle it.

### Web

Browsers cannot open OS-level device settings screens. On Web, `open`, `openAndroid`, and `openIOS` resolve cleanly to `{ status: false }`.

## Example App

The `example-app/` directory links to the plugin via `file:..` and provides an interactive picker for testing `open`, `openAndroid`, `openIOS`, and `getPluginVersion`.

<!-- capgo-related-plugins:start -->
## Related Capgo Plugins

### Need more features? Full-suite Capgo plugins

This plugin is a focused, lightweight package. If you need a broader native feature set in one plugin:

- [`@capgo/capacitor-intent-launcher`](https://github.com/Cap-go/capacitor-intent-launcher) ([docs](https://capgo.app/docs/plugins/intent-launcher/)) — Need more than Opening native iOS and Android system settings screens (Wi-Fi, Bluetooth, App Details, Notifications, Location, Accessibility, Battery, etc.)? `@capgo/capacitor-intent-launcher` includes this plus Arbitrary Android intents with custom actions/extras/flags/data/MIME types and activity results, launching third-party apps (`openApplication`), and reading installed app icons (`getApplicationIconAsync`).

### Complementary Capgo plugins

- [`@capgo/capacitor-permissions`](https://github.com/Cap-go/capacitor-permissions) ([docs](https://capgo.app/docs/plugins/permissions/)) — `capacitor-permissions` includes `openSettings` for app/notification settings; use `capacitor-native-settings` for 50+ specific Android/iOS settings screens.

<!-- capgo-related-plugins:end -->

## API

<docgen-index>

* [`open(...)`](#open)
* [`openAndroid(...)`](#openandroid)
* [`openIOS(...)`](#openios)
* [`getPluginVersion()`](#getpluginversion)
* [Interfaces](#interfaces)
* [Enums](#enums)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

Capacitor plugin for opening native iOS and Android system settings screens.

### open(...)

```typescript
open(options: OpenSettingsOptions) => Promise<OpenSettingsResult>
```

Open the platform-appropriate native settings screen.

On Android, opens the screen specified by `optionAndroid`.
On iOS, opens `UIApplication.openSettingsURLString` for <a href="#iossettings">`IOSSettings.App`</a>,
`UIApplication.openNotificationSettingsURLString` (iOS 16+) for <a href="#iossettings">`IOSSettings.AppNotification`</a>,
and safely falls back to `UIApplication.openSettingsURLString` for all other <a href="#iossettings">`IOSSettings`</a> values.
On Web, returns `{ status: false }`.

| Param         | Type                                                                | Description                              |
| ------------- | ------------------------------------------------------------------- | ---------------------------------------- |
| **`options`** | <code><a href="#opensettingsoptions">OpenSettingsOptions</a></code> | Platform-specific settings destinations. |

**Returns:** <code>Promise&lt;<a href="#opensettingsresult">OpenSettingsResult</a>&gt;</code>

**Since:** 9.0.0

--------------------


### openAndroid(...)

```typescript
openAndroid(options: OpenAndroidSettingsOptions) => Promise<OpenSettingsResult>
```

Open an Android system settings screen directly.

Supported on Android. Rejects as unimplemented on iOS and returns `{ status: false }` on Web.

| Param         | Type                                                                              | Description                   |
| ------------- | --------------------------------------------------------------------------------- | ----------------------------- |
| **`options`** | <code><a href="#openandroidsettingsoptions">OpenAndroidSettingsOptions</a></code> | Android settings destination. |

**Returns:** <code>Promise&lt;<a href="#opensettingsresult">OpenSettingsResult</a>&gt;</code>

**Since:** 9.0.0

--------------------


### openIOS(...)

```typescript
openIOS(options: OpenIOSSettingsOptions) => Promise<OpenSettingsResult>
```

Open an iOS settings screen directly.

Uses only Apple-documented public URL constants (`UIApplication.openSettingsURLString` and
`UIApplication.openNotificationSettingsURLString` on iOS 16+) so apps avoid App Store review rejections.
Supported on iOS. Rejects as unimplemented on Android and returns `{ status: false }` on Web.

| Param         | Type                                                                      | Description               |
| ------------- | ------------------------------------------------------------------------- | ------------------------- |
| **`options`** | <code><a href="#openiossettingsoptions">OpenIOSSettingsOptions</a></code> | iOS settings destination. |

**Returns:** <code>Promise&lt;<a href="#opensettingsresult">OpenSettingsResult</a>&gt;</code>

**Since:** 9.0.0

--------------------


### getPluginVersion()

```typescript
getPluginVersion() => Promise<PluginVersionResult>
```

Get the native Capacitor plugin version.

**Returns:** <code>Promise&lt;<a href="#pluginversionresult">PluginVersionResult</a>&gt;</code>

**Since:** 9.0.0

--------------------


### Interfaces


#### OpenSettingsResult

Result returned after attempting to open a native settings screen.

| Prop         | Type                 | Description                                                                          |
| ------------ | -------------------- | ------------------------------------------------------------------------------------ |
| **`status`** | <code>boolean</code> | `true` when the native settings screen was launched successfully, otherwise `false`. |


#### OpenSettingsOptions

Options for opening a settings screen on either Android or iOS.

| Prop                | Type                                                        | Description                                                                                                                                                                                                                                                                                                             |
| ------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`optionAndroid`** | <code><a href="#androidsettings">AndroidSettings</a></code> | Settings screen to open on Android.                                                                                                                                                                                                                                                                                     |
| **`optionIOS`**     | <code><a href="#iossettings">IOSSettings</a></code>         | Settings destination to open on iOS. On iOS, <a href="#iossettings">`IOSSettings.App`</a> opens `UIApplication.openSettingsURLString`, `IOSSettings.AppNotification` opens `UIApplication.openNotificationSettingsURLString` (iOS 16+), and all other values safely fall back to `UIApplication.openSettingsURLString`. |


#### OpenAndroidSettingsOptions

Options for opening an Android settings screen.

| Prop         | Type                                                        | Description                         |
| ------------ | ----------------------------------------------------------- | ----------------------------------- |
| **`option`** | <code><a href="#androidsettings">AndroidSettings</a></code> | Settings screen to open on Android. |


#### OpenIOSSettingsOptions

Options for opening an iOS settings destination.

| Prop         | Type                                                | Description                                                                                                                                                                                                                                                                             |
| ------------ | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`option`** | <code><a href="#iossettings">IOSSettings</a></code> | Settings destination to open on iOS. `IOSSettings.App` uses `UIApplication.openSettingsURLString`, `IOSSettings.AppNotification` uses `UIApplication.openNotificationSettingsURLString` (iOS 16+), and all other enum values safely fall back to `UIApplication.openSettingsURLString`. |


#### PluginVersionResult

Plugin version payload.

| Prop          | Type                | Description                          |
| ------------- | ------------------- | ------------------------------------ |
| **`version`** | <code>string</code> | Native or web plugin version string. |


### Enums


#### AndroidSettings

| Members                      | Value                                  | Description                                                                                                                                                              |
| ---------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **`Accessibility`**          | <code>'accessibility'</code>           | Accessibility settings (`Settings.ACTION_ACCESSIBILITY_SETTINGS`).                                                                                                       |
| **`Account`**                | <code>'account'</code>                 | Add account screen (`Settings.ACTION_ADD_ACCOUNT`).                                                                                                                      |
| **`AirplaneMode`**           | <code>'airplane_mode'</code>           | Airplane mode settings (`Settings.ACTION_AIRPLANE_MODE_SETTINGS`).                                                                                                       |
| **`Apn`**                    | <code>'apn'</code>                     | Access Point Names (APN) settings (`Settings.ACTION_APN_SETTINGS`).                                                                                                      |
| **`ApplicationDetails`**     | <code>'application_details'</code>     | Current app details screen (`Settings.ACTION_APPLICATION_DETAILS_SETTINGS`).                                                                                             |
| **`ApplicationDevelopment`** | <code>'application_development'</code> | Developer options screen (`Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS`).                                                                                           |
| **`Application`**            | <code>'application'</code>             | Application settings (`Settings.ACTION_APPLICATION_SETTINGS`).                                                                                                           |
| **`AppNotification`**        | <code>'app_notification'</code>        | Current app notification settings (`Settings.ACTION_APP_NOTIFICATION_SETTINGS`).                                                                                         |
| **`AppNotifcationPolicy`**   | <code>'app_notification_policy'</code> | Do Not Disturb / notification policy access settings (`Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS`).                                                            |
| **`BatteryOptimization`**    | <code>'battery_optimization'</code>    | Battery optimization settings (`Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` when permitted, otherwise `Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS`). |
| **`BiometricEnroll`**        | <code>'biometric_enroll'</code>        | Biometric enrollment settings (`Settings.ACTION_BIOMETRIC_ENROLL` on Android 11+, falling back to `Settings.ACTION_SECURITY_SETTINGS` on older versions).                |
| **`Bluetooth`**              | <code>'bluetooth'</code>               | Bluetooth settings (`Settings.ACTION_BLUETOOTH_SETTINGS`).                                                                                                               |
| **`Captioning`**             | <code>'captioning'</code>              | Captioning settings (`Settings.ACTION_CAPTIONING_SETTINGS`).                                                                                                             |
| **`Cast`**                   | <code>'cast'</code>                    | Cast / wireless display settings (`Settings.ACTION_CAST_SETTINGS`).                                                                                                      |
| **`DataRoaming`**            | <code>'data_roaming'</code>            | Data roaming settings (`Settings.ACTION_DATA_ROAMING_SETTINGS`).                                                                                                         |
| **`Date`**                   | <code>'date'</code>                    | Date and time settings (`Settings.ACTION_DATE_SETTINGS`).                                                                                                                |
| **`Display`**                | <code>'display'</code>                 | Display settings (`Settings.ACTION_DISPLAY_SETTINGS`).                                                                                                                   |
| **`Dream`**                  | <code>'dream'</code>                   | Screen saver / Daydream settings (`Settings.ACTION_DREAM_SETTINGS`).                                                                                                     |
| **`Home`**                   | <code>'home'</code>                    | Default home app settings (`Settings.ACTION_HOME_SETTINGS`).                                                                                                             |
| **`Keyboard`**               | <code>'keyboard'</code>                | Input method / keyboard settings (`Settings.ACTION_INPUT_METHOD_SETTINGS`).                                                                                              |
| **`KeyboardSubType`**        | <code>'keyboard_subtype'</code>        | Input method subtype settings (`Settings.ACTION_INPUT_METHOD_SUBTYPE_SETTINGS`).                                                                                         |
| **`Locale`**                 | <code>'locale'</code>                  | Language and locale settings (`Settings.ACTION_LOCALE_SETTINGS`).                                                                                                        |
| **`Location`**               | <code>'location'</code>                | Location services settings (`Settings.ACTION_LOCATION_SOURCE_SETTINGS`).                                                                                                 |
| **`ManageApplications`**     | <code>'manage_applications'</code>     | Installed applications management screen (`Settings.ACTION_MANAGE_APPLICATIONS_SETTINGS`).                                                                               |
| **`ManageAllApplications`**  | <code>'manage_all_applications'</code> | All applications management screen (`Settings.ACTION_MANAGE_ALL_APPLICATIONS_SETTINGS`).                                                                                 |
| **`MemoryCard`**             | <code>'memory_card'</code>             | External storage / SD card settings (`Settings.ACTION_MEMORY_CARD_SETTINGS`).                                                                                            |
| **`Network`**                | <code>'network'</code>                 | Network operator settings (`Settings.ACTION_NETWORK_OPERATOR_SETTINGS`).                                                                                                 |
| **`NfcSharing`**             | <code>'nfcsharing'</code>              | NFC sharing / Android Beam settings (`Settings.ACTION_NFCSHARING_SETTINGS`, falling back to `Settings.ACTION_NFC_SETTINGS` on newer Android versions).                   |
| **`NfcPayment`**             | <code>'nfc_payment'</code>             | Tap & pay / NFC payment settings (`Settings.ACTION_NFC_PAYMENT_SETTINGS`).                                                                                               |
| **`NfcSettings`**            | <code>'nfc_settings'</code>            | NFC settings (`Settings.ACTION_NFC_SETTINGS`).                                                                                                                           |
| **`Print`**                  | <code>'print'</code>                   | Print settings (`Settings.ACTION_PRINT_SETTINGS`).                                                                                                                       |
| **`Privacy`**                | <code>'privacy'</code>                 | Backup and privacy settings (`Settings.ACTION_PRIVACY_SETTINGS`).                                                                                                        |
| **`QuickLaunch`**            | <code>'quick_launch'</code>            | Quick launch shortcut settings (`Settings.ACTION_QUICK_LAUNCH_SETTINGS`).                                                                                                |
| **`Search`**                 | <code>'search'</code>                  | Search settings (`Settings.ACTION_SEARCH_SETTINGS`).                                                                                                                     |
| **`Security`**               | <code>'security'</code>                | Security settings (`Settings.ACTION_SECURITY_SETTINGS`).                                                                                                                 |
| **`Settings`**               | <code>'settings'</code>                | Main system settings screen (`Settings.ACTION_SETTINGS`).                                                                                                                |
| **`ShowRegulatoryInfo`**     | <code>'show_regulatory_info'</code>    | Regulatory information screen (`Settings.ACTION_SHOW_REGULATORY_INFO`).                                                                                                  |
| **`Sound`**                  | <code>'sound'</code>                   | Sound and vibration settings (`Settings.ACTION_SOUND_SETTINGS`).                                                                                                         |
| **`Storage`**                | <code>'storage'</code>                 | Internal storage settings (`Settings.ACTION_INTERNAL_STORAGE_SETTINGS`).                                                                                                 |
| **`Sync`**                   | <code>'sync'</code>                    | Account sync settings (`Settings.ACTION_SYNC_SETTINGS`).                                                                                                                 |
| **`Usage`**                  | <code>'usage'</code>                   | Usage access settings (`Settings.ACTION_USAGE_ACCESS_SETTINGS`).                                                                                                         |
| **`UserDictionary`**         | <code>'user_dictionary'</code>         | Personal dictionary settings (`Settings.ACTION_USER_DICTIONARY_SETTINGS`).                                                                                               |
| **`VoiceInput`**             | <code>'voice_input'</code>             | Voice input settings (`Settings.ACTION_VOICE_INPUT_SETTINGS`).                                                                                                           |
| **`Wifi`**                   | <code>'wifi'</code>                    | Wi-Fi settings (`Settings.ACTION_WIFI_SETTINGS`).                                                                                                                        |
| **`WifiIp`**                 | <code>'wifi_ip'</code>                 | Advanced Wi-Fi IP settings (`Settings.ACTION_WIFI_IP_SETTINGS`).                                                                                                         |
| **`Wireless`**               | <code>'wireless'</code>                | Wireless and network settings (`Settings.ACTION_WIRELESS_SETTINGS`).                                                                                                     |
| **`ZenMode`**                | <code>'zen_mode'</code>                | Do Not Disturb / Zen Mode priority settings (`Settings.ACTION_ZEN_MODE_PRIORITY_SETTINGS`).                                                                              |


#### IOSSettings

| Members                        | Value                                   | Description                                                                                                                                                                                                                            |
| ------------------------------ | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`App`**                      | <code>'app'</code>                      | Opens the current app's settings page via `UIApplication.openSettingsURLString`.                                                                                                                                                       |
| **`AppNotification`**          | <code>'appNotification'</code>          | Opens the current app's notification settings page via `UIApplication.openNotificationSettingsURLString` (iOS 16+), falling back to `UIApplication.openSettingsURLString` if unavailable.                                              |
| **`About`**                    | <code>'about'</code>                    | About settings. Safely falls back to the app's settings page (`UIApplication.openSettingsURLString`) for App Store safety.                                                                                                             |
| **`Accessibility`**            | <code>'accessibility'</code>            | Accessibility settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                               |
| **`AutoLock`**                 | <code>'autoLock'</code>                 | Auto-Lock settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                   |
| **`Bluetooth`**                | <code>'bluetooth'</code>                | Bluetooth settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                   |
| **`DateTime`**                 | <code>'dateTime'</code>                 | Date & Time settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                 |
| **`FaceTime`**                 | <code>'facetime'</code>                 | FaceTime settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                    |
| **`General`**                  | <code>'general'</code>                  | General settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                     |
| **`Keyboard`**                 | <code>'keyboard'</code>                 | Keyboard settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                    |
| **`iCloud`**                   | <code>'iCloud'</code>                   | iCloud settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                      |
| **`iCloudStorageBackup`**      | <code>'iCloudStorageBackup'</code>      | iCloud Storage & Backup settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                     |
| **`International`**            | <code>'international'</code>            | Language & Region settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                           |
| **`LocationServices`**         | <code>'locationServices'</code>         | Location Services settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                           |
| **`Music`**                    | <code>'music'</code>                    | Music settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                       |
| **`Notes`**                    | <code>'notes'</code>                    | Notes settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                       |
| **`Notifications`**            | <code>'notifications'</code>            | Notifications settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety. Prefer <a href="#iossettings">`IOSSettings.AppNotification`</a> to open your app's notification settings directly on iOS 16+. |
| **`Phone`**                    | <code>'phone'</code>                    | Phone settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                       |
| **`Photos`**                   | <code>'photos'</code>                   | Photos settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                      |
| **`ManagedConfigurationList`** | <code>'managedConfigurationList'</code> | VPN & Device Management / Profiles settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                          |
| **`Reset`**                    | <code>'reset'</code>                    | Reset settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                       |
| **`Ringtone`**                 | <code>'ringtone'</code>                 | Ringtone settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                    |
| **`Sounds`**                   | <code>'sounds'</code>                   | Sounds & Haptics settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                            |
| **`SoftwareUpdate`**           | <code>'softwareUpdate'</code>           | Software Update settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                             |
| **`Store`**                    | <code>'store'</code>                    | App Store settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                   |
| **`Tracking`**                 | <code>'tracking'</code>                 | App Tracking Transparency settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                   |
| **`Wallpaper`**                | <code>'wallpaper'</code>                | Wallpaper settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                   |
| **`WiFi`**                     | <code>'wifi'</code>                     | Wi-Fi settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                                       |
| **`Tethering`**                | <code>'tethering'</code>                | Personal Hotspot / Tethering settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                |
| **`DoNotDisturb`**             | <code>'doNotDisturb'</code>             | Do Not Disturb / Focus settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.                                                                                                                      |

</docgen-api>
