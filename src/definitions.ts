/**
 * Android system settings screens supported by `open` and `openAndroid`.
 *
 * Each value maps to its corresponding `android.provider.Settings.ACTION_*` intent.
 */
export enum AndroidSettings {
  /**
   * Accessibility settings (`Settings.ACTION_ACCESSIBILITY_SETTINGS`).
   */
  Accessibility = 'accessibility',

  /**
   * Add account screen (`Settings.ACTION_ADD_ACCOUNT`).
   */
  Account = 'account',

  /**
   * Airplane mode settings (`Settings.ACTION_AIRPLANE_MODE_SETTINGS`).
   */
  AirplaneMode = 'airplane_mode',

  /**
   * Access Point Names (APN) settings (`Settings.ACTION_APN_SETTINGS`).
   */
  Apn = 'apn',

  /**
   * Current app details screen (`Settings.ACTION_APPLICATION_DETAILS_SETTINGS`).
   */
  ApplicationDetails = 'application_details',

  /**
   * Developer options screen (`Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS`).
   */
  ApplicationDevelopment = 'application_development',

  /**
   * Application settings (`Settings.ACTION_APPLICATION_SETTINGS`).
   */
  Application = 'application',

  /**
   * Current app notification settings (`Settings.ACTION_APP_NOTIFICATION_SETTINGS`).
   */
  AppNotification = 'app_notification',

  /**
   * Do Not Disturb / notification policy access settings (`Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS`).
   */
  AppNotifcationPolicy = 'app_notification_policy',

  /**
   * Battery optimization settings (`Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` when permitted,
   * otherwise `Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS`).
   */
  BatteryOptimization = 'battery_optimization',

  /**
   * Biometric enrollment settings (`Settings.ACTION_BIOMETRIC_ENROLL` on Android 11+,
   * falling back to `Settings.ACTION_SECURITY_SETTINGS` on older versions).
   */
  BiometricEnroll = 'biometric_enroll',

  /**
   * Bluetooth settings (`Settings.ACTION_BLUETOOTH_SETTINGS`).
   */
  Bluetooth = 'bluetooth',

  /**
   * Captioning settings (`Settings.ACTION_CAPTIONING_SETTINGS`).
   */
  Captioning = 'captioning',

  /**
   * Cast / wireless display settings (`Settings.ACTION_CAST_SETTINGS`).
   */
  Cast = 'cast',

  /**
   * Data roaming settings (`Settings.ACTION_DATA_ROAMING_SETTINGS`).
   */
  DataRoaming = 'data_roaming',

  /**
   * Date and time settings (`Settings.ACTION_DATE_SETTINGS`).
   */
  Date = 'date',

  /**
   * Display settings (`Settings.ACTION_DISPLAY_SETTINGS`).
   */
  Display = 'display',

  /**
   * Screen saver / Daydream settings (`Settings.ACTION_DREAM_SETTINGS`).
   */
  Dream = 'dream',

  /**
   * Default home app settings (`Settings.ACTION_HOME_SETTINGS`).
   */
  Home = 'home',

  /**
   * Input method / keyboard settings (`Settings.ACTION_INPUT_METHOD_SETTINGS`).
   */
  Keyboard = 'keyboard',

  /**
   * Input method subtype settings (`Settings.ACTION_INPUT_METHOD_SUBTYPE_SETTINGS`).
   */
  KeyboardSubType = 'keyboard_subtype',

  /**
   * Language and locale settings (`Settings.ACTION_LOCALE_SETTINGS`).
   */
  Locale = 'locale',

  /**
   * Location services settings (`Settings.ACTION_LOCATION_SOURCE_SETTINGS`).
   */
  Location = 'location',

  /**
   * Installed applications management screen (`Settings.ACTION_MANAGE_APPLICATIONS_SETTINGS`).
   */
  ManageApplications = 'manage_applications',

  /**
   * All applications management screen (`Settings.ACTION_MANAGE_ALL_APPLICATIONS_SETTINGS`).
   */
  ManageAllApplications = 'manage_all_applications',

  /**
   * External storage / SD card settings (`Settings.ACTION_MEMORY_CARD_SETTINGS`).
   */
  MemoryCard = 'memory_card',

  /**
   * Network operator settings (`Settings.ACTION_NETWORK_OPERATOR_SETTINGS`).
   */
  Network = 'network',

  /**
   * NFC sharing / Android Beam settings (`Settings.ACTION_NFCSHARING_SETTINGS`,
   * falling back to `Settings.ACTION_NFC_SETTINGS` on newer Android versions).
   */
  NfcSharing = 'nfcsharing',

  /**
   * Tap & pay / NFC payment settings (`Settings.ACTION_NFC_PAYMENT_SETTINGS`).
   */
  NfcPayment = 'nfc_payment',

  /**
   * NFC settings (`Settings.ACTION_NFC_SETTINGS`).
   */
  NfcSettings = 'nfc_settings',

  /**
   * Print settings (`Settings.ACTION_PRINT_SETTINGS`).
   */
  Print = 'print',

  /**
   * Backup and privacy settings (`Settings.ACTION_PRIVACY_SETTINGS`).
   */
  Privacy = 'privacy',

  /**
   * Quick launch shortcut settings (`Settings.ACTION_QUICK_LAUNCH_SETTINGS`).
   */
  QuickLaunch = 'quick_launch',

  /**
   * Search settings (`Settings.ACTION_SEARCH_SETTINGS`).
   */
  Search = 'search',

  /**
   * Security settings (`Settings.ACTION_SECURITY_SETTINGS`).
   */
  Security = 'security',

  /**
   * Main system settings screen (`Settings.ACTION_SETTINGS`).
   */
  Settings = 'settings',

  /**
   * Regulatory information screen (`Settings.ACTION_SHOW_REGULATORY_INFO`).
   */
  ShowRegulatoryInfo = 'show_regulatory_info',

  /**
   * Sound and vibration settings (`Settings.ACTION_SOUND_SETTINGS`).
   */
  Sound = 'sound',

  /**
   * Internal storage settings (`Settings.ACTION_INTERNAL_STORAGE_SETTINGS`).
   */
  Storage = 'storage',

  /**
   * Account sync settings (`Settings.ACTION_SYNC_SETTINGS`).
   */
  Sync = 'sync',

  /**
   * Usage access settings (`Settings.ACTION_USAGE_ACCESS_SETTINGS`).
   */
  Usage = 'usage',

  /**
   * Personal dictionary settings (`Settings.ACTION_USER_DICTIONARY_SETTINGS`).
   */
  UserDictionary = 'user_dictionary',

  /**
   * Voice input settings (`Settings.ACTION_VOICE_INPUT_SETTINGS`).
   */
  VoiceInput = 'voice_input',

  /**
   * Wi-Fi settings (`Settings.ACTION_WIFI_SETTINGS`).
   */
  Wifi = 'wifi',

  /**
   * Advanced Wi-Fi IP settings (`Settings.ACTION_WIFI_IP_SETTINGS`).
   */
  WifiIp = 'wifi_ip',

  /**
   * Wireless and network settings (`Settings.ACTION_WIRELESS_SETTINGS`).
   */
  Wireless = 'wireless',

  /**
   * Do Not Disturb / Zen Mode priority settings (`Settings.ACTION_ZEN_MODE_PRIORITY_SETTINGS`).
   */
  ZenMode = 'zen_mode',
}

/**
 * iOS settings destinations supported by `open` and `openIOS`.
 *
 * Apple App Review only guarantees the public URL constants `UIApplication.openSettingsURLString`
 * (`App`) and `UIApplication.openNotificationSettingsURLString` (`AppNotification` on iOS 16+).
 * To avoid App Store rejections caused by private `App-Prefs:` URL schemes, all other enum values
 * are accepted for API compatibility and automatically fall back safely to
 * `UIApplication.openSettingsURLString`.
 */
export enum IOSSettings {
  /**
   * Opens the current app's settings page via `UIApplication.openSettingsURLString`.
   */
  App = 'app',

  /**
   * Opens the current app's notification settings page via `UIApplication.openNotificationSettingsURLString` (iOS 16+),
   * falling back to `UIApplication.openSettingsURLString` if unavailable.
   */
  AppNotification = 'appNotification',

  /**
   * About settings. Safely falls back to the app's settings page (`UIApplication.openSettingsURLString`) for App Store safety.
   */
  About = 'about',

  /**
   * Accessibility settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Accessibility = 'accessibility',

  /**
   * Auto-Lock settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  AutoLock = 'autoLock',

  /**
   * Bluetooth settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Bluetooth = 'bluetooth',

  /**
   * Date & Time settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  DateTime = 'dateTime',

  /**
   * FaceTime settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  FaceTime = 'facetime',

  /**
   * General settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  General = 'general',

  /**
   * Keyboard settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Keyboard = 'keyboard',

  /**
   * iCloud settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  iCloud = 'iCloud',

  /**
   * iCloud Storage & Backup settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  iCloudStorageBackup = 'iCloudStorageBackup',

  /**
   * Language & Region settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  International = 'international',

  /**
   * Location Services settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  LocationServices = 'locationServices',

  /**
   * Music settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Music = 'music',

  /**
   * Notes settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Notes = 'notes',

  /**
   * Notifications settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   * Prefer `IOSSettings.AppNotification` to open your app's notification settings directly on iOS 16+.
   */
  Notifications = 'notifications',

  /**
   * Phone settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Phone = 'phone',

  /**
   * Photos settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Photos = 'photos',

  /**
   * VPN & Device Management / Profiles settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  ManagedConfigurationList = 'managedConfigurationList',

  /**
   * Reset settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Reset = 'reset',

  /**
   * Ringtone settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Ringtone = 'ringtone',

  /**
   * Sounds & Haptics settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Sounds = 'sounds',

  /**
   * Software Update settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  SoftwareUpdate = 'softwareUpdate',

  /**
   * App Store settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Store = 'store',

  /**
   * App Tracking Transparency settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Tracking = 'tracking',

  /**
   * Wallpaper settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Wallpaper = 'wallpaper',

  /**
   * Wi-Fi settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  WiFi = 'wifi',

  /**
   * Personal Hotspot / Tethering settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  Tethering = 'tethering',

  /**
   * Do Not Disturb / Focus settings. Safely falls back to `UIApplication.openSettingsURLString` for App Store safety.
   */
  DoNotDisturb = 'doNotDisturb',
}

/**
 * Options for opening a settings screen on either Android or iOS.
 */
export interface OpenSettingsOptions {
  /**
   * Settings screen to open on Android.
   */
  optionAndroid: AndroidSettings;

  /**
   * Settings destination to open on iOS.
   *
   * On iOS, `IOSSettings.App` opens `UIApplication.openSettingsURLString`,
   * `IOSSettings.AppNotification` opens `UIApplication.openNotificationSettingsURLString` (iOS 16+),
   * and all other values safely fall back to `UIApplication.openSettingsURLString`.
   */
  optionIOS: IOSSettings;
}

/**
 * Options for opening an Android settings screen.
 */
export interface OpenAndroidSettingsOptions {
  /**
   * Settings screen to open on Android.
   */
  option: AndroidSettings;
}

/**
 * Options for opening an iOS settings destination.
 */
export interface OpenIOSSettingsOptions {
  /**
   * Settings destination to open on iOS.
   *
   * `IOSSettings.App` uses `UIApplication.openSettingsURLString`,
   * `IOSSettings.AppNotification` uses `UIApplication.openNotificationSettingsURLString` (iOS 16+),
   * and all other enum values safely fall back to `UIApplication.openSettingsURLString`.
   */
  option: IOSSettings;
}

/**
 * Result returned after attempting to open a native settings screen.
 */
export interface OpenSettingsResult {
  /**
   * `true` when the native settings screen was launched successfully, otherwise `false`.
   */
  status: boolean;
}

/**
 * Plugin version payload.
 */
export interface PluginVersionResult {
  /**
   * Native or web plugin version string.
   */
  version: string;
}

/**
 * Capacitor plugin for opening native iOS and Android system settings screens.
 */
export interface NativeSettingsPlugin {
  /**
   * Open the platform-appropriate native settings screen.
   *
   * On Android, opens the screen specified by `optionAndroid`.
   * On iOS, opens `UIApplication.openSettingsURLString` for `IOSSettings.App`,
   * `UIApplication.openNotificationSettingsURLString` (iOS 16+) for `IOSSettings.AppNotification`,
   * and safely falls back to `UIApplication.openSettingsURLString` for all other `IOSSettings` values.
   * On Web, returns `{ status: false }`.
   *
   * @param options Platform-specific settings destinations.
   * @returns A promise resolving to `{ status: true }` if opened, or `{ status: false }` otherwise.
   * @since 9.0.0
   */
  open(options: OpenSettingsOptions): Promise<OpenSettingsResult>;

  /**
   * Open an Android system settings screen directly.
   *
   * Supported on Android. Rejects as unimplemented on iOS and returns `{ status: false }` on Web.
   *
   * @param options Android settings destination.
   * @returns A promise resolving to `{ status: true }` if opened, or `{ status: false }` otherwise.
   * @since 9.0.0
   */
  openAndroid(options: OpenAndroidSettingsOptions): Promise<OpenSettingsResult>;

  /**
   * Open an iOS settings screen directly.
   *
   * Uses only Apple-documented public URL constants (`UIApplication.openSettingsURLString` and
   * `UIApplication.openNotificationSettingsURLString` on iOS 16+) so apps avoid App Store review rejections.
   * Supported on iOS. Rejects as unimplemented on Android and returns `{ status: false }` on Web.
   *
   * @param options iOS settings destination.
   * @returns A promise resolving to `{ status: true }` if opened, or `{ status: false }` otherwise.
   * @since 9.0.0
   */
  openIOS(options: OpenIOSSettingsOptions): Promise<OpenSettingsResult>;

  /**
   * Get the native Capacitor plugin version.
   *
   * @returns A promise resolving to the native plugin version (or `'web'` on Web).
   * @since 9.0.0
   */
  getPluginVersion(): Promise<PluginVersionResult>;
}
