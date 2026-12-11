import UIKit
import XCTest
@testable import NativeSettingsPlugin

class NativeSettingsTests: XCTestCase {
    func testAppResolvesOpenSettingsURLString() {
        let implementation = NativeSettings()
        let urlString = implementation.resolveSettingsURLString(for: "app")

        XCTAssertEqual(urlString, UIApplication.openSettingsURLString)
    }

    func testAppNotificationResolvesOpenNotificationSettingsURLString() {
        let implementation = NativeSettings()
        let urlString = implementation.resolveSettingsURLString(for: "appNotification")

        if #available(iOS 16.0, *) {
            XCTAssertEqual(urlString, UIApplication.openNotificationSettingsURLString)
        } else {
            XCTAssertEqual(urlString, UIApplication.openSettingsURLString)
        }
    }

    func testAllKnownOptionsResolveSafely() {
        let implementation = NativeSettings()

        for option in NativeSettings.IOSSettingOption.allCases {
            let resolved = implementation.resolveSettingsURLString(for: option.rawValue)
            XCTAssertNotNil(resolved, "Expected valid public URL string for \(option.rawValue)")
            if option != .appNotification {
                XCTAssertEqual(resolved, UIApplication.openSettingsURLString)
            }
        }
    }

    func testInvalidOptionReturnsNil() {
        let implementation = NativeSettings()

        XCTAssertNil(implementation.resolveSettingsURLString(for: ""))
        XCTAssertNil(implementation.resolveSettingsURLString(for: "unknownSetting"))
    }
}
