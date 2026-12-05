# Integration & Completion Audit — 2026-12-05

## Decision
Do not rebuild the simulator or migrate the old overlay again. All three repositories were inspected: current trees, history, old branch comparison, actual source call sites and exact CI results. This is a scoped engineering audit, not exhaustive upstream review, signed release or physical qualification.

- Lab code: [a18f8071312f5e64bd80dee2834f29fb0e53321e](https://github.com/baghdadhost-wq/G2-Virtual-Lab/commit/a18f8071312f5e64bd80dee2834f29fb0e53321e); all three workflows passed.
- App code: [5f5979aa349dda1e0c48deb0c5ffbe846efa6e33](https://github.com/baghdadhost-wq/Faceclaw-Extended/commit/5f5979aa349dda1e0c48deb0c5ffbe846efa6e33); Tests, iOS, secret scan and dependency audit passed. Host 1544/1548, 4 skips; fresh 14/14 without failures or skips.
- Hub status: 47511932800 passed.
- Old lab branch `faceclaw-extended` (358ad01346cf73588b973c16e7f287b2dec2e888) is 1 commit ahead / 11 behind main as of the reviewed pair; its only implementation is the old capture overlay, already migrated into current app. Do not merge/reapply it. Preserve history.
- New peer documentation commits 31e1716e582490a5120bee5ed61e5034cbb2fb3c and 25ccb36104d6934cd97720b3e36c2a28425312e6 record this audit. Keep qualification lock on exact audited code revisions, deliberately record doc-only main drift. Do not transfer CI evidence to a new SHA. The committed fixture pin in Lab is historical; app fresh pin matches exact lab. 
- [Latest unsigned IPA artifact](https://github.com/baghdadhost-wq/Faceclaw-Extended/actions/runs/47511830459/artifacts/15929284286), SHA256 `f845c9ba999b0811fa3121d1eccff0879985d245d43eac887fb99206c3daefa3`. Actual archive contains Amiri and OFL; native simulator and device compilation passed. No signed installation.

## Verified, reusable scopes
| ID | Component | Evidence | Limit |
|---|---|---|---|
| SIM-01 | Behavioral renderer and browser | [47511773516](https://github.com/baghdadhost-wq/G2-Virtual-Lab/actions/runs/47511773516/job/145648461203) — 201/204 host checks, 3 peer-only skips; 4/4 reference; complete pinned scene fixture earlier | No optical or hardware proof |
| SIM-02 | Record-level sessions and compression | [47511773516](https://github.com/baghdadhost-wq/G2-Virtual-Lab/actions/runs/47511773516/job/145648461203) — Deterministic per-eye session/epoch, compression/fault/reconnect tests | Not Bluetooth service or live device |
| SIM-03 | Stock normal scenario | [47498450209](https://github.com/baghdadhost-wq/G2-Virtual-Lab/actions/runs/47498450209/job/145606793225) — 33/33 pinned stock 2.4.0.24 semantic checks | Not arbitrary firmware or physical boot |
| SIM-04 | Stock unknown-marker rejection | [47499071791](https://github.com/baghdadhost-wq/G2-Virtual-Lab/actions/runs/47499071791/job/145608739489) — 29/29 rejection checks | Negative scenario only |
| SIM-05 | Faceclaw/38 fallback frame | [47499071791](https://github.com/baghdadhost-wq/G2-Virtual-Lab/actions/runs/47499071791/job/145608739712) — Exact main reset and SRAM frame equality | Not full custom boot |
| SIM-06 | Offline native framebuffer interchange | [47500674262](https://github.com/baghdadhost-wq/G2-Virtual-Lab/actions/runs/47500674262/job/145613765570) — 165888/165888 pixels equal through scene and compressed session | Not live bridge; lens unassigned |
| SIM-07 | Virtual display feature policy | [47511773516](https://github.com/baghdadhost-wq/G2-Virtual-Lab/actions/runs/47511773516/job/145648461203) — Independent virtual blanking, brightness, capture, gestures and restore | No native panel electrical power control |
| SIM-08 | Bounded declarative virtual apps | [47511773516](https://github.com/baghdadhost-wq/G2-Virtual-Lab/actions/runs/47511773516/job/145648461203) — JSON ABI, lifecycle, paired ACK, checkpoint/recovery | Not native executable app runtime |
| APP-01 | Fresh layout/wire/ordered-policy comparison | [47511830466](https://github.com/baghdadhost-wq/Faceclaw-Extended/actions/runs/47511830466/job/145648636456) — 14/14 fresh, zero skips/failures; direct synthetic relay test | Not native glyph raster, live GATT or physical routing |
| APP-02 | Existing iOS composite PNG export | [47511830466](https://github.com/baghdadhost-wq/Faceclaw-Extended/actions/runs/47511830466/job/145648636211) — Full/crop lock guard and UI entry points; old overlay migrated | Not lens readback, on-device share or full privacy audit |
| APP-03 | iOS native simulator/device build + IPA incl. Amiri | [47511830459](https://github.com/baghdadhost-wq/Faceclaw-Extended/actions/runs/47511830459/job/145648636278) — Unsigned artifact 15929284286, verified archive and native build | No signed install or physical testing |
| HUB-01 | Exact-commit central status retrieval | [47511932800](https://github.com/baghdadhost-wq/G2-Development-Hub/actions/runs/47511932800/job/145648968009) — Central status CI passed; reports separate pending vs success | Report success alone is not release clearance |

## Remaining work only
| Task | Gap | Reuse | Acceptance boundary |
|---|---|---|---|
| H015 | Live companion-to-lab virtual transport | SessionLink; FakeLink; session.cjs; compressed-session.cjs | No live GATT adapter found in reviewed trees or old branch. Production BLE link and virtual session already exist; join them, not duplicate. |
| H016 | Live firmware bridge | Blackwall/Renode pinned scenarios; native-frame.cjs | Offline framebuffer transfer already verified, no continuous execution/control path found. |
| H017 | Missing virtual peripherals / full custom boot | emulation/*.py; pins.json | Only bounded stock and fallback scenarios verified; qualify actual required peripherals and custom boot. |
| H006 | Native Arabic raster and marks | Amiri asset; rtl-text.ts; script-layout.ts | Synthetic visual order and static coverage verified; real mark placement / bitmap fidelity open. |
| H007 | Actual capability handshake | DeviceInfoProbeFlow; CfwTransport; CfwMessageWindow | Logical masks and relay behavior verified in tests; hardware capability not established. |
| H008 | Opt-in independent eye display / brightness / depth | features.cjs; existing companion rendering | Virtual prototypes already verified; actual firmware-supported companion controls and recovery remain. |
| H009 | Slides integration | Teleprompter and existing presentation pipeline | External presenter content, privacy and bitmap transport remain. |
| H010 | Native local app runtime | AppLab declarative ABI | Virtual app prototype exists; native ABI and resource bounds unverified. |
| H011 | Remaining dev advisory review | Dependency audit workflow | Previously targeted production/critical fixes verified; remaining advisories not cleared. |
| H012 | Audio/RPC/privacy and device capture | Existing full/crop PNG and voice features | Capture component not to be rebuilt; audit remaining consent/transport/physical behavior. |
| H013 | Signed and physical qualification | Unsigned IPA, pinned stock scenario | No signing or hardware access. Explicit separate approval before any flash. |
| H014 | Two-phone simulator | User-deferred plan | Deferred, not current work. |

## Priority
H015 and H016 are parallel eligible integration work; H017 follows live firmware evidence. H006, H007, H011 and H012 can continue independently. H008 and dependent tasks keep capability/safety gates. H014 remains deferred. No duplication of verified components, license mixing, public firmware/captures, real radio impersonation, authentication bypass or flashing.

## Repeatable validation
`node --test scripts/core.test.cjs` checks audit references and pin consistency. Unified pinned qualification automatically runs on changes to the lock, audit manifest, or workflow; manual dispatch remains. Host regression, fresh cross-check and strict exact peer evidence are required. A green workflow is not physical or release readiness. Audit records historical source scope and exact evidence; no invented completion percentage.

## Verified live host acceptance
App 35821573380445408b1bd51b4cb47ddf9a6a0ae5 / lab 58b8a682dc7f3f82fbe0561b0c4ca26b1ddbf525 passed actual 47514249281 / 145656118982: BUILD SUCCESSFUL, required executed-test marker gate passed, fresh contract 14/14 with no skips/failures. Production GlassesSessionCore sends actual persistent compressed CFW packets via test-only FakeLink into independent persistent Node endpoint; 2 synthetic frames compared on both 64x32 virtual lenses (8192 pixel comparisons), renderer-generated wire ACKs drive session. H015 verified for its bounded host acceptance, not stock auth, full GATT radio, firmware execution or physical device. H018 added for expanded live fault/reconnect and stock GATT coverage. H016 remains open after verified synthetic live native prerequisite. Keep historical release evidence pins pending latest native app result. No release/sign/flash.
