# STATUS.md correction (2026-12-17 audit)

The "device-trust CONFIRMED" verdict in docs/STATUS.md was built on several wrong premises.
Re-reading the raw captures (`tools/api-capture.har`, `tools/auth-inbox/latest.json`) and live rules
(2026-12-17) gives this:

## What the old verdict got wrong

1. **"Both use the SAME live sign prefix 67979"** — false. The 400 record's *sent* sign is
   `63556:eb640b82…:eda:6a7b05e3` (the extension's own re-sign from StreamFork's config).
   The `67979:6f4c…` value in the record is the app's ORIGINAL header, which was overwritten.
2. **"the capture contains a 200 AND the 400 side by side"** — false. `api-capture.har` (Nov 10)
   contains no 400 at all; the 400 is a different session a day later (Nov 11, different `x-hash`
   `jGWRI62…` vs `hgSNdSX…`).
3. **"live fetch gives 67979"** — false today. StreamFork's `onlyfans.json` serves the
   `63556:{}:{:x}:6a7b05e3` family (stale). Current OnlyFans rules (dynamicrule.com v33, observed
   2026-12-16 17:45Z, revision `202612161732-dec2b45edf` = the `x-of-rev` header onlyfans.com returns
   today):
   - `static_param oSIxoXh1GzAwcIghMnXUtvhOGUf30Qse`
   - `format 69750:{}:{:x}:6b22cb2d`
   - `checksum_constant -556`, 32 `checksum_indexes`, `remove_headers: ["user_id"]`
4. **"the re-signed request has the same headers as the app's"** — false. The old `buildSigned`
   dropped `x-hash` (which the app's 200 requests carry). Now it copies `x-hash` (and `x-of-rev`)
   case-insensitively from the intercepted request.

## What is actually established

- sign does NOT cover the body (HAR e16 2 B and e17 3932 B share one sign+time, both 200).
- our re-sign math reproduces any given config exactly (matched the recorded 63556 sign byte for byte).
- `POST /api2/v2/init` from a shell with the current rules + a fresh x-bc → 200; with the stale
  63556 rules → also 200; without x-bc → 400 `Something went wrong. [BB91C8D6]`; garbage sign →
  400 `code:401`. So /init accepts stale rules — it is NOT evidence about the DRM endpoint.
- anonymous POST to the DRM endpoint → 401 "Access denied"; the license exchange must run
  in-browser with the session cookie (receiver on 127.0.0.1:8799 captures the result).

## Open question (to resolve by probe, not by argument)

The 400 `{"code":0,"message":"Getting license error"}` could be caused by:
(a) our pywidevine emulator challenge (body, incl. device cert "Google sdk_gphone64_arm64"),
(b) stale signing rules / missing x-hash on the DRM endpoint,
(c) the licence body shape (client_id "inka.com", f8/f9 fields).

## Probe added (in-browser, same session, 2 requests)

After reloading the extension + the OnlyFans page, run in the DevTools console:

    await window.pdGetLicense()              // our 2823-byte emulator challenge
    await window.pdGetLicense(null, "app")   // the app's own 3932-byte challenge, replayed

Both re-sign with live rules. Each result lands in `tools/auth-inbox/drm_manual_ours_*.json` and
`drm_manual_app-3932_*.json`.

- ours 400, app 200  → the request pipeline (sign/headers/rules) is fine; the emulator body/cert is
  what OnlyFans rejects → get a trusted device / reuse the inka.com device cert.
- ours 400, app 400  → the request pipeline itself is wrong (rules/headers); device story is dead.
- both 200            → nothing was wrong with the body; the fix was the stale rules / x-hash.
