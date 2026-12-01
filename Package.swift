// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "CapgoBackgroundGeolocation",
    platforms: [.iOS(.v16)],
    products: [
        .library(
            name: "CapgoBackgroundGeolocation",
            targets: ["CapgoBackgroundGeolocationPlugin"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor.git", from: "9.0.0")
    ],
    targets: [
        .target(
            name: "CapgoBackgroundGeolocationPlugin",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor")
            ],
            path: "ios",
            sources: ["Sources/CapgoBackgroundGeolocationPlugin"],
            swiftSettings: [
                // .define("BGGEO_LOCATION_LOG_SQLITE"),
            ],
            // linkerSettings: [.linkedLibrary("sqlite3")],
        ),
        .testTarget(
            name: "CapgoBackgroundGeolocationPluginTests",
            dependencies: ["CapgoBackgroundGeolocationPlugin"],
            path: "ios/Tests/CapgoBackgroundGeolocationPluginTests",
            swiftSettings: [
                // .define("BGGEO_LOCATION_LOG_SQLITE"),
            ])
    ]
)
