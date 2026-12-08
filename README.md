# SecureX-VPN
vpn  pro world vpn 
# SecureX VPN — starter project

Premium black-and-blue starter for a VPN website and Flutter Android app.

## What is included
- `website/`: responsive landing page with feature, plans and FAQ sections.
- `android/`: Flutter UI prototype with connect-state demo, server picker, premium toggle and an ad placeholder.

## Important: this is not a functioning VPN service yet
The Android Connect button only changes the demo screen state. No VPN tunnel is created, no traffic is encrypted or routed, no user accounts are stored, no ads are served, and no payments are processed. Do not present this prototype as a security product or use it to protect traffic.

A production service still needs, at minimum:
1. A properly configured WireGuard server fleet and firewall/network design.
2. A secure backend for account entitlements, device registration, short-lived VPN configuration delivery, subscription status and abuse prevention.
3. Native Android VPN integration using Android's `VpnService` and a vetted WireGuard implementation, with lifecycle, reconnect, DNS, IPv6 and leak testing.
4. Privacy policy, terms, support process, incident response and applicable legal/compliance review (including India-specific CERT-In requirements where applicable).
5. Google Play Billing for in-app digital subscriptions where required by Play policy, plus server-side purchase verification.
6. AdMob integration only after consent/privacy setup and policy review. Do not show ads while a user is using an active VPN tunnel if the ad flow could interfere with connectivity or policy compliance; design placements carefully.

## Preview the website
Open `website/index.html` in a browser. No build tools are required.

## Run the Android UI prototype
1. Install Flutter SDK and Android Studio.
2. Open a terminal in the `android` folder.
3. Run `flutter create .` once to generate the Android platform wrapper files.
4. Run `flutter pub get`.
5. Run `flutter run` with an Android emulator or USB-debugging-enabled phone.

If Flutter is not installed, install it using the official guide: https://docs.flutter.dev/get-started/install

## Next implementation milestone
Before adding ads or payments, implement and test the real WireGuard connection path and secure backend. Keep demo labels visible until that work is complete.
