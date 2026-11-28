# Patches for node_modules dependencies

These are source patches for third-party packages in `node_modules/`.
`node_modules/` is not committed, so a patch here is the durable record of a
fix that was applied to a dependency. To re-apply after a fresh `npm install`:

```bash
# from the repo root, for each *.patch in this directory:
patch -p1 --dry-run < patches/<name>.patch && patch -p1 < patches/<name>.patch
```

For a permanent fix, prefer `patch-package` (with a `postinstall` hook) or
upstreaming the change to the package itself. Until then, any APK built from
a fresh checkout will NOT contain these fixes unless the patch is applied first.

## capacitor-firebase-authentication-6.3.1-google-handler-lazy.patch

- Package: `@capacitor-firebase/authentication@6.3.1`
- File: `android/src/main/java/io/capawesome/capacitorjs/plugins/firebase/authentication/FirebaseAuthentication.java`
- Why: fixed2 (2026-11-28) crashed instantly on launch right after adding
  `FirebaseAuthentication: { providers: ['google.com'] }` to `capacitor.config.ts`.
  That config makes the plugin build a `GoogleSignInClient` eagerly at plugin
  load time (`FirebaseAuthenticationPlugin.load()` -> `FirebaseAuthentication`
  constructor -> `initAuthProviderHandlers()` -> `new GoogleAuthProviderHandler(this)`).
  If that construction fails on the device, it can kill the app before it ever
  opens. The exact throwing call could not be pinned down without a device
  logcat (every Java call in the chain either cannot throw or throws an
  Exception that Capacitor contains); the construction is the only code that
  changed between the working build and the crashing one.
- What it does: the Google handler is created lazily and guarded with
  `catch (Throwable)` both at load time and on first use. A failure leaves the
  handler null and sign-in rejects the call with a readable error
  ("Google sign-in is not available: the Google sign-in handler could not be
  created on this device.") instead of crashing the app. The app therefore
  always opens; a sign-in failure shows up on the app's error screen.
- APK: `wind-admin-app-debug-fixed3.apk` (SHA-1 unchanged, no new Firebase
  fingerprint registration needed).
- Follow-up: if fixed3 still crashes when signing in, capture `adb logcat`
  during the crash to get the exact stack trace; the construction is now
  guarded, so a remaining crash would point at the sign-in intent launch /
  Play Services on the phone.
