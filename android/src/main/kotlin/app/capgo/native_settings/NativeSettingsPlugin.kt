package app.capgo.native_settings

import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "NativeSettings")
class NativeSettingsPlugin : Plugin() {

    private val pluginVersion = "9.0.0"
    private val implementation = NativeSettings()

    @PluginMethod
    fun open(call: PluginCall) {
        val option = call.getString("optionAndroid")
        if (option.isNullOrBlank()) {
            call.reject("optionAndroid is required")
            return
        }

        openSetting(option, call)
    }

    @PluginMethod
    fun openAndroid(call: PluginCall) {
        val option = call.getString("option")
        if (option.isNullOrBlank()) {
            call.reject("option is required")
            return
        }

        openSetting(option, call)
    }

    @PluginMethod
    fun openIOS(call: PluginCall) {
        call.unimplemented("openIOS is not implemented on Android.")
    }

    @PluginMethod
    fun getPluginVersion(call: PluginCall) {
        val ret = JSObject().apply {
            put("version", pluginVersion)
        }
        call.resolve(ret)
    }

    private fun openSetting(option: String, call: PluginCall) {
        val launched = implementation.open(context, activity, option)
        val ret = JSObject().apply {
            put("status", launched)
        }
        call.resolve(ret)
    }
}
