package app.capgo.native_settings

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class NativeSettingsTest {

    private val expectedOptions = listOf(
        "accessibility",
        "account",
        "airplane_mode",
        "apn",
        "application_details",
        "application_development",
        "application",
        "app_notification",
        "app_notification_policy",
        "battery_optimization",
        "biometric_enroll",
        "bluetooth",
        "captioning",
        "cast",
        "data_roaming",
        "date",
        "display",
        "dream",
        "home",
        "keyboard",
        "keyboard_subtype",
        "locale",
        "location",
        "manage_applications",
        "manage_all_applications",
        "memory_card",
        "network",
        "nfcsharing",
        "nfc_payment",
        "nfc_settings",
        "print",
        "privacy",
        "quick_launch",
        "search",
        "security",
        "settings",
        "show_regulatory_info",
        "sound",
        "storage",
        "sync",
        "usage",
        "user_dictionary",
        "voice_input",
        "wifi",
        "wifi_ip",
        "wireless",
        "zen_mode",
    )

    @Test
    fun allExpectedOptionsAreSupported() {
        val implementation = NativeSettings()
        assertEquals(47, expectedOptions.size)
        assertEquals(expectedOptions.toSet(), NativeSettings.ALL_SUPPORTED_OPTIONS)
        for (option in expectedOptions) {
            assertTrue("Expected option '$option' to be supported", implementation.isSupportedOption(option))
        }
    }

    @Test
    fun unknownOptionsAreRejected() {
        val implementation = NativeSettings()
        assertFalse(implementation.isSupportedOption(""))
        assertFalse(implementation.isSupportedOption("   "))
        assertFalse(implementation.isSupportedOption("non_existent_setting"))
    }
}
