import Foundation
import Capacitor

@objc(NativeSettingsPlugin)
public class NativeSettingsPlugin: CAPPlugin, CAPBridgedPlugin {
    private let pluginVersion: String = "9.0.0"

    public let identifier = "NativeSettingsPlugin"
    public let jsName = "NativeSettings"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "open", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openAndroid", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openIOS", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "getPluginVersion", returnType: CAPPluginReturnPromise)
    ]

    private let implementation = NativeSettings()

    @objc func open(_ call: CAPPluginCall) {
        guard let option = call.getString("optionIOS"), !option.isEmpty else {
            call.reject("optionIOS is required")
            return
        }

        openSetting(option: option, call: call)
    }

    @objc func openAndroid(_ call: CAPPluginCall) {
        call.unimplemented("openAndroid is not implemented on iOS.")
    }

    @objc func openIOS(_ call: CAPPluginCall) {
        guard let option = call.getString("option"), !option.isEmpty else {
            call.reject("option is required")
            return
        }

        openSetting(option: option, call: call)
    }

    @objc func getPluginVersion(_ call: CAPPluginCall) {
        call.resolve([
            "version": self.pluginVersion
        ])
    }

    private func openSetting(option: String, call: CAPPluginCall) {
        implementation.open(option: option) { status in
            call.resolve([
                "status": status
            ])
        }
    }
}
