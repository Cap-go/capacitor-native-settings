import Foundation
import UIKit

@objc public class NativeSettings: NSObject {
    public enum IOSSettingOption: String, CaseIterable {
        case app
        case appNotification
        case about
        case accessibility
        case autoLock
        case bluetooth
        case dateTime
        case facetime
        case general
        case keyboard
        case iCloud
        case iCloudStorageBackup
        case international
        case locationServices
        case music
        case notes
        case notifications
        case phone
        case photos
        case managedConfigurationList
        case reset
        case ringtone
        case sounds
        case softwareUpdate
        case store
        case tracking
        case wallpaper
        case wifi
        case tethering
        case doNotDisturb
    }

    @objc public func resolveSettingsURLString(for option: String) -> String? {
        let trimmed = option.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty, let setting = IOSSettingOption(rawValue: trimmed) else {
            return nil
        }

        switch setting {
        case .appNotification:
            if #available(iOS 16.0, *) {
                return UIApplication.openNotificationSettingsURLString
            }
            return UIApplication.openSettingsURLString
        default:
            return UIApplication.openSettingsURLString
        }
    }

    @objc public func open(option: String, completion: @escaping (Bool) -> Void) {
        guard let urlString = resolveSettingsURLString(for: option),
              let url = URL(string: urlString) else {
            completion(false)
            return
        }

        DispatchQueue.main.async {
            guard UIApplication.shared.canOpenURL(url) else {
                completion(false)
                return
            }

            UIApplication.shared.open(url, options: [:]) { success in
                completion(success)
            }
        }
    }
}
