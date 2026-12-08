# Check details

Use `$APP` for the app source folder, `$PLIST` for Info.plist, `$STORE` for the store text files. Read ranges (`sed -n`), not whole files.

## 1 Info.plist purpose strings (5.1.1(ii), 2.5.4)
Map code use to a key. Run each grep over `$APP`:
- EventKit: `grep -rln "import EventKit\|EKEventStore" $APP` -> NSCalendarsFullAccessUsageDescription (iOS 17+), NSCalendarsUsageDescription, NSRemindersFullAccessUsageDescription
- Location: `CLLocationManager|import CoreLocation` -> NSLocationWhenInUseUsageDescription (Always only if used)
- Mic: `AVAudioRecorder|AVAudioApplication.requestRecordPermission|AVCaptureDevice.*audio` -> NSMicrophoneUsageDescription
- Speech: `SFSpeechRecognizer` -> NSSpeechRecognitionUsageDescription
- Photos: `PHPhotoLibrary|PhotosPicker` (picker needs no key) -> NSPhotoLibraryUsageDescription
- Contacts: `import Contacts|CNContactStore` -> NSContactsUsageDescription
- Camera: `AVCaptureSession|UIImagePickerController` -> NSCameraUsageDescription
- Bluetooth: `CBCentralManager` -> NSBluetoothAlwaysUsageDescription
- Tracking: `ATTrackingManager|ASIdentifierManager` -> NSUserTrackingUsageDescription
- Alarms: `AlarmKit|AlarmManager` -> NSAlarmKitUsageDescription (verify name in Xcode)
- Other: `NSFaceIDUsageDescription` if LocalAuthentication; `NSUserNotifications` needs no key.
Finding: key missing (crash and reject), key unused (5.1.1(iii)), string generic ("needs access", "for features") or not saying the user benefit.
Background modes: `grep -A8 UIBackgroundModes $PLIST` vs code: audio -> AVAudioSession playback; fetch/processing -> BGTaskScheduler; remote-notification -> push. A declared mode with no code use is a 2.5.4 finding. Check BGTaskSchedulerPermittedIdentifiers match registered identifiers.

## 2 Privacy manifest
- `find . -name PrivacyInfo.xcprivacy`; missing in app target = high.
- Code use to category: `UserDefaults|@AppStorage` -> UserDefaults (CA92.1); `creationDate|modificationDate|attributesOfItem|fileModificationDate` -> FileTimestamp (C617.1 or 3B52.1); `systemUptime|ProcessInfo.*systemUptime|mach_absolute_time` -> SystemBootTime (35F9.1); `volumeAvailableCapacity|systemFreeSize|attributesOfFileSystem` -> DiskSpace (E174.1 or 85F4.1); `activeInputModes` -> ActiveKeyboards.
- Tracking: NSPrivacyTracking true needs domains and ATT. Grep for ad or attribution SDKs (`AppsFlyer|Adjust|Branch|Firebase|Facebook|Google-Mobile-Ads|AdServices`). `AdServices` attribution token alone is not tracking, note it.
- Collected data: compare with network calls (`URLSession|supabase|x-client-info`): receipt ID, purchase history, device ID, name, location, calendar content, usage data. Each sent item must appear in NSPrivacyCollectedDataTypes and the App Store privacy labels.
- Third-party SDKs: `find . -name Package.resolved -o -name Podfile.lock`; list each; ones on Apple's list need their own manifest in the built framework.

## 3 Paywall and subscriptions (3.1.1, 3.1.2)
Find: `grep -rln "Product.SubscriptionInfo\|Product.products\|\.purchase(" $APP`, `*.storekit`.
Check on the paywall screen: price (displayPrice), period, trial length and price after, billed amount most prominent, auto-renew and cancel text, Restore button (`AppStore.sync` or `Transaction.currentEntitlements`), Terms and Privacy links (visible and working URLs), no link or text pointing to outside purchase (`grep -rn "stripe\|checkout\|buy on our site" $APP`), manage subscriptions (`showManageSubscriptions`), offer codes (`presentOfferCodeRedeemSheet|offerCodeRedemption`) reachable from settings or paywall. Trial wording in the UI and store text must match the StoreKit config and App Store Connect offer (a changed trial can serve no trial for a while; see products.md). Weekly plan under 7 days breaks 3.1.2(a) only if the plan itself is under 7 days; weekly is OK.
Free exit on the paywall must be real if the app says "free".
Paywall extras checklist (added 2026-11-26, a briefing app paywall change):
- Rating or review count on the paywall: must be the app's real public App Store rating (lookup or ASC), never typed in, never another app's; hide it below a minimum count rather than show a weak or stale one. No "#1" or "top rated" claims the store does not show. (2.3.1, 3.1.2)
- Server-driven paywall text: find where it comes from (`grep -rn "paywall_copy\|PAYWALL_" supabase/functions`); the server must never be able to change price, period, trial length or the renewal and legal text; those stay from StoreKit and the app. (3.1.2(a))
- Free exit: visible without scrolling at default text size, a real tap target (44 pt), and it leads to the free product, not to a second paywall. (3.1.2, 5.1.1)
- Data-safety line ("We don't sell your personal information"): must match the App Privacy labels and privacy policy; any "never shared" claim needs both to agree. (5.1.2)
- Billed amount stays the most prominent price text; no new line may outshine it. (3.1.2(a))

## 4 Login and accounts (4.8, 5.1.1(v))
`grep -rn "ASAuthorization\|GIDSignIn\|MSAL\|signIn\|Facebook" $APP`. Third-party primary login with no Sign in with Apple = 4.8. Optional connect-to-cloud-calendar (not primary login) is usually fine; say so. Account creation or `user_id` creation without a delete path = 5.1.1(v): grep `deleteAccount|delete_account|Delete my data`. A reset of local data alone is not enough if server data is kept; there must be a delete-everything path or direct web link. Core features must work without login.

- Deletion that exists only as a backend or support-email process does not meet 5.1.1(v) when the app lets a user create an account or an account-like identity (for example, connecting Google or Microsoft creates a user row). Report it as medium with the fix "an in-app path that starts deletion (a row in Settings that calls the delete function, or opens a page that does)". Raise it to high if Apple has rejected this app for it before, or if the app shows a visible sign-in.

## 5 Review notes and demo access (2.1)
Read the Review Notes draft. Needs: demo account or "no account needed", how to trigger the alarm and background audio, that content is generated on a server and may take N minutes, AI use, how to reach purchases (sandbox), offer-code steps, anything gated by time of day or region. Missing = medium, or high when a feature is unreachable without an account.

## 6 Store text vs build (2.3.x)
Extract every claim (description, What's New, promo text, screenshot captions, event text) into a list. For each, grep the code or CHANGELOG for proof. Also: `grep -in "android\|google play\|windows\|beta\|test\|lorem\|TODO\|coming soon" $STORE`; competitor or trademark names (2.3.7); price in name or keywords; name over 30 chars; subtitle over 30; keywords over 100; localizations: `ls $APP/*.lproj` vs store languages; previews: raw capture only, no device frames or marketing overlays beyond narration and captions (2.3.4); screenshots show real use (2.3.3). Never use em dashes in customer copy (house rule, not Apple's).

## 7 AI and generated content (1.1, 1.2, 4.7, 5.1.2(i))
Find providers: `grep -rn "openai\|anthropic\|elevenlabs\|gemini" $APP supabase/functions` (server too). Check: privacy policy names the AI and TTS providers; any personal data (name, calendar titles, location) sent to a third-party AI is disclosed and has consent in the app (onboarding or permission flow); if chat or talk-back exists: filter, report, block, contact info (1.2). News content: no 1.1.7 profiteering framing, no claims presented as fact that are false (1.1.6).

## 8 Completeness and stability (2.1, 2.2)
`grep -rn "TestFlight\|DEBUG\|#if DEBUG\|staging\|localhost\|127.0.0.1\|beta\|Test mode\|screenshotMode\|-uitest" $APP`. Debug-only code must be inside `#if DEBUG`. Check endpoints in a Release config. Dead buttons: `grep -rn "action: {}\|Button.*{ *}\|TODO\|fatalError(" $APP`. Feature flags for unfinished features default off. Check the launch path (App entry file) for force unwraps and missing-config crashes.

## 9 Age rating (1.3, 2.3.6)
Compare App Store Connect age answers (in the review pack or metadata) with content: news may include violence and mature themes, user-supplied web links, unrestricted web access, AI chat. Kids Category or "kids" wording in metadata with third-party analytics = high. Rating too low for news content = medium.

## 10 Minimum functionality, spam, data (4.2, 4.3, 5.1.1(viii), 5.1.2)
Is there native value beyond a web view (`grep -rn "WKWebView" $APP` count vs native views)? Aggregator or link collection (4.2.2): headlines must have original or processed value. Duplicate or near-duplicate app (4.3). No data sale or sharing with brokers; no repurposing (5.1.2(ii)); no profile building. Licensed content (5.2): news and sports and market data sources must be allowed to be used; flag unlicensed feeds as medium and say it is already a known accepted risk if products.md says so.
