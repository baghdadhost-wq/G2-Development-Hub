# Primary goal — native firmware emulator

User clarified on 2026-12-05: the simulator is for testing the actual modified system intended to be installed in Even G2, not merely the companion UI.

**Completion requires exact firmware bytes executed in a native virtual board, real feature tests and reproducible fault/reset/recovery evidence.** Never equate a host renderer, synthetic ACK, companion app, screenshot replay, or synthetic Cortex-M55 program with executing the modified firmware. Preserve all already verified components as supporting tools. Real device safety and signing are separate.

Current target: Faceclaw/45 is required by the companion app `35821573380445408b1bd51b4cb47ddf9a6a0ae5`. The pinned upstream g2flash `f6fdd42389563af9954c4e5321cdeaa02d9ff286` has that revision and matching generated app patch hashes. Prior actual native evidence concerns Faceclaw/38, not 45. Our own novel modified firmware for all requested features has not been built yet. This difference is fundamental.

Acceptance stages:
1. H019 exact 45 candidate reconstruction and actual native startup. Check mapped binary SHA, observer/reset anchors, guest execution, faults and guards.
2. H017 qualify real missing models and custom boot boundaries; H016 connect original native runtime and framebuffer/real input, not another synthetic bridge.
3. H020 build exact feature candidate under a separate source/patch manifest. Establish firmware versus companion responsibilities, not a fictitious monolithic OS.
4. H021 execute candidate, check feature semantics, native framebuffer, runtime, negative controls and reset. Define coverage per feature, no invented completeness percentage.
5. H022 verify virtual update, interruption, recovery and stock restoration. H013 physical/signed qualification remains separately gated, no automatic release or flash.

H015 remains verified only for host integration. H018 and companion features are lower priority while native target proof is incomplete. No deferred two-phone work until core completion and explicit user instruction.

---

## Historical roadmap (supporting work)
# Master plan
Goal: improve Even G2 simulation and Faceclaw companion application in parallel. This hub is coordination, not replacement of peer task files.
1. Stabilize current candidate: fix Android runtime regex compatibility; restore Gradle dependency resolution; rerun fresh cross-project tests and iOS compilation. Preserve all original tests.
2. Arabic: verify visual order/cluster wrapping and then real font coverage, mark positioning, contextual line shaping and bitmap fidelity.
3. G2 protocol: improve ACK/window/reconnect, per-eye routing and capability handshake; prove virtual behavior before opt-in companion controls.
4. Slides private presentation, display settings (coordinate depth vs optical focus), capture privacy, local app runtime feasibility, resource safety and firmware qualification.
5. Review dependency advisories; signed app launch, physical checks and recovery before release or any flash.
6. Deferred: two-phone remote simulator (iPhone 7 Plus / iPhone 15 Pro Max) only after core project completion per user. No implementation now.
Task graph is a cross-project priority view, not a replacement for Faceclaw task-state.json or Lab PLAN.md. Mark verified only with actual run and scope. H002/H003/H011 can be worked independently. No arbitrary completion percentages.
## Audited integration priorities
See INTEGRATION_AUDIT.md before implementing any task. H015 live host adapter and H016 live firmware bridge now have explicit acceptance boundaries, H017 follows native bridge evidence. Existing verified component scopes must be reused. Preserve all original task dependencies and deferred two-phone work.

H015 first host endpoint and H016 synthetic live monitor prerequisites passed; full production-session live test and original native firmware integration remain separate gates. See current HANDOFF.

## Hardware-first gate — verified board inventory
Lab 6e6587276e44e1e5b2798652dac85ac0c04dd259 adds exact byte-level upstream board identity and read-only REPL inventory. Actual 47521021944 jobs 145677179009 and 145677179243 succeeded; preflight 24 tests passed, 71 stock vs 70 Faceclaw declarations, equality false, strict shared-board qualification blocked. Previous 47516706103 / 145663748937 verified native /38 and /45 fallback touch/wake frames (10/10 each; 165888 pixels per image; same frame SHA); not full boot, custom HUD or physical proof. H017 remains ready for evidence-backed hardware correction; H016 live native bridge still open. H020 explicitly depends on both: do not develop the modified system until the fixed hardware model is independently verified. Keep historical evidence lock unchanged. No firmware, native board, or app changes in this audit; no flashing.
