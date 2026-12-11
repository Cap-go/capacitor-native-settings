package app.capgo.native_settings

import android.Manifest
import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.provider.Settings

class NativeSettings {

    companion object {
        internal const val ACTION_ZEN_MODE_PRIORITY_SETTINGS = "android.settings.ZEN_MODE_PRIORITY_SETTINGS"
        private const val ACTION_APP_NOTIFICATION_SETTINGS_LEGACY = "android.settings.APP_NOTIFICATION_SETTINGS"
        private const val EXTRA_APP_PACKAGE_LEGACY = "app_package"
        private const val EXTRA_APP_UID_LEGACY = "app_uid"

        internal val SIMPLE_ACTION_MAP: Map<String, String> = mapOf(
            "accessibility" to Settings.ACTION_ACCESSIBILITY_SETTINGS,
            "account" to Settings.ACTION_ADD_ACCOUNT,
            "airplane_mode" to Settings.ACTION_AIRPLANE_MODE_SETTINGS,
            "apn" to Settings.ACTION_APN_SETTINGS,
            "application_development" to Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS,
            "application" to Settings.ACTION_APPLICATION_SETTINGS,
            "app_notification_policy" to Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS,
            "bluetooth" to Settings.ACTION_BLUETOOTH_SETTINGS,
            "captioning" to Settings.ACTION_CAPTIONING_SETTINGS,
            "cast" to Settings.ACTION_CAST_SETTINGS,
            "data_roaming" to Settings.ACTION_DATA_ROAMING_SETTINGS,
            "date" to Settings.ACTION_DATE_SETTINGS,
            "display" to Settings.ACTION_DISPLAY_SETTINGS,
            "dream" to Settings.ACTION_DREAM_SETTINGS,
            "home" to Settings.ACTION_HOME_SETTINGS,
            "keyboard" to Settings.ACTION_INPUT_METHOD_SETTINGS,
            "keyboard_subtype" to Settings.ACTION_INPUT_METHOD_SUBTYPE_SETTINGS,
            "locale" to Settings.ACTION_LOCALE_SETTINGS,
            "location" to Settings.ACTION_LOCATION_SOURCE_SETTINGS,
            "manage_applications" to Settings.ACTION_MANAGE_APPLICATIONS_SETTINGS,
            "manage_all_applications" to Settings.ACTION_MANAGE_ALL_APPLICATIONS_SETTINGS,
            "memory_card" to Settings.ACTION_MEMORY_CARD_SETTINGS,
            "network" to Settings.ACTION_NETWORK_OPERATOR_SETTINGS,
            "nfc_payment" to Settings.ACTION_NFC_PAYMENT_SETTINGS,
            "nfc_settings" to Settings.ACTION_NFC_SETTINGS,
            "print" to Settings.ACTION_PRINT_SETTINGS,
            "privacy" to Settings.ACTION_PRIVACY_SETTINGS,
            "quick_launch" to Settings.ACTION_QUICK_LAUNCH_SETTINGS,
            "search" to Settings.ACTION_SEARCH_SETTINGS,
            "security" to Settings.ACTION_SECURITY_SETTINGS,
            "settings" to Settings.ACTION_SETTINGS,
            "show_regulatory_info" to Settings.ACTION_SHOW_REGULATORY_INFO,
            "sound" to Settings.ACTION_SOUND_SETTINGS,
            "storage" to Settings.ACTION_INTERNAL_STORAGE_SETTINGS,
            "sync" to Settings.ACTION_SYNC_SETTINGS,
            "usage" to Settings.ACTION_USAGE_ACCESS_SETTINGS,
            "user_dictionary" to Settings.ACTION_USER_DICTIONARY_SETTINGS,
            "voice_input" to Settings.ACTION_VOICE_INPUT_SETTINGS,
            "wifi" to Settings.ACTION_WIFI_SETTINGS,
            "wifi_ip" to Settings.ACTION_WIFI_IP_SETTINGS,
            "wireless" to Settings.ACTION_WIRELESS_SETTINGS,
        )

        internal val ALL_SUPPORTED_OPTIONS: Set<String> = SIMPLE_ACTION_MAP.keys + setOf(
            "application_details",
            "app_notification",
            "battery_optimization",
            "biometric_enroll",
            "nfcsharing",
            "zen_mode",
        )
    }

    fun isSupportedOption(option: String): Boolean {
        return ALL_SUPPORTED_OPTIONS.contains(option.trim())
    }

    fun open(context: Context, activity: Activity?, option: String): Boolean {
        val key = option.trim()
        val candidates = buildCandidateIntents(context, key)
        if (candidates.isEmpty()) {
            return false
        }

        val packageManager = context.packageManager
        for (intent in candidates) {
            if (launchIfResolvable(context, activity, packageManager, intent)) {
                return true
            }
        }

        return false
    }

    internal fun buildCandidateIntents(context: Context, key: String): List<Intent> {
        if (!isSupportedOption(key)) {
            return emptyList()
        }

        val candidates = mutableListOf<Intent>()
        val packageUri = Uri.fromParts("package", context.packageName, null)

        when (key) {
            "application_details" -> {
                candidates.add(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, packageUri))
            }

            "app_notification" -> {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    candidates.add(
                        Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).apply {
                            putExtra(Settings.EXTRA_APP_PACKAGE, context.packageName)
                        },
                    )
                } else {
                    candidates.add(
                        Intent(ACTION_APP_NOTIFICATION_SETTINGS_LEGACY).apply {
                            putExtra(EXTRA_APP_PACKAGE_LEGACY, context.packageName)
                            putExtra(EXTRA_APP_UID_LEGACY, context.applicationInfo.uid)
                        },
                    )
                }
                candidates.add(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, packageUri))
            }

            "battery_optimization" -> {
                val hasDirectPermission =
                    context.packageManager.checkPermission(
                        Manifest.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS,
                        context.packageName,
                    ) == PackageManager.PERMISSION_GRANTED
                if (hasDirectPermission) {
                    candidates.add(Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, packageUri))
                }
                candidates.add(Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS))
            }

            "biometric_enroll" -> {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                    candidates.add(Intent(Settings.ACTION_BIOMETRIC_ENROLL))
                }
                candidates.add(Intent(Settings.ACTION_SECURITY_SETTINGS))
            }

            "nfcsharing" -> {
                @Suppress("DEPRECATION")
                candidates.add(Intent(Settings.ACTION_NFCSHARING_SETTINGS))
                candidates.add(Intent(Settings.ACTION_NFC_SETTINGS))
            }

            "zen_mode" -> {
                candidates.add(Intent(ACTION_ZEN_MODE_PRIORITY_SETTINGS))
                candidates.add(Intent(Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS))
            }

            else -> {
                val action = SIMPLE_ACTION_MAP[key] ?: return emptyList()
                candidates.add(Intent(action))
            }
        }

        if (key != "settings") {
            candidates.add(Intent(Settings.ACTION_SETTINGS))
        }

        return candidates
    }

    private fun launchIfResolvable(
        context: Context,
        activity: Activity?,
        packageManager: PackageManager,
        intent: Intent,
    ): Boolean {
        if (intent.resolveActivity(packageManager) == null) {
            return false
        }

        return try {
            if (activity != null) {
                activity.startActivity(intent)
            } else {
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                context.startActivity(intent)
            }
            true
        } catch (_: ActivityNotFoundException) {
            false
        } catch (_: SecurityException) {
            false
        }
    }
}
