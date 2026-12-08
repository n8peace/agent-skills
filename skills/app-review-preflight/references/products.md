# App-specific paths to fill in

Copy this section for each app before running the preflight. Keep it in the app repo if it contains private details.

## <App name>

- Repo root: `<path>`
- iOS target and `Info.plist`: `<path>`
- Privacy manifest: find with `find <repo-root> -name PrivacyInfo.xcprivacy -not -path "*/build/*"`
- StoreKit configuration: `<path>`; check groups, offers, prices and periods.
- Store text: `<path>`; include the current release notes and review notes.
- Review pack and changelog: `<paths>`
- Backend functions: `<path>`; trace data sent to AI, speech or analytics providers.
- Features needing review notes: `<background audio, sign-in, subscriptions, live content or other relevant features>`
- Past review feedback: `<guideline, finding and fix>`
- Regions and trader status: verify in App Store Connect for this app.
