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

## Verified first milestone

## Native firmware milestone H019 verified
Actual target qualification 47516036158 / 145661685528 on lab a96b2623bbf089df1bf62e9d88ccfb5259634550 succeeded; all four workflows green. Earlier failures retained: 47515410186 generic preflight ValueError; 47515627186 ImportError during mapped SHA before execution; 47515790272 and 47515986376 Renode exit 133 during reference execution. Fix matched upstream open interactive Docker console stdin pipe (real child test), moved mapped-byte export to stable CPU pause without changing guest or guards. Exact Faceclaw/45 reconstructed from 50 matched app patch operations; 82/82 anchors; target raw 3829744 bytes SHA256 c7b97cdaa82d1a0614cb1e6d5027a63885f6ec14be2675a777f457dea52b0e58; actual native target 80582187 executed instructions, held at PC 5375086, paused, CFSR/HFSR/guard/memory/observer loss all zero. /38 reference passed with 80457407 instructions. Scope main reset to original activation hold only. Native frame/input/complete custom boot still not passed; H017 and H016 eligible, H020/H021/H022 gated. New lab 222685318a759406abbb11cd6ac899d8a06102c4 adds old touch/wake profile address inventory, actual 47516234480 pending. Do not apply old profile by changing only hash. App native 47514249332 completed successfully, unsigned artifact 15930578730. Keep original audit lock for historical exact paired workflow evidence; new target proof separate. No physical connection, flash, release, vendor bytes or private capture published.

## Hardware-first acceptance clarification (2026-12-05)
User requires a faithful version-independent board, with feature changes only in system/companion. Fix board only where hardware evidence supports correction, never to make a candidate pass. Behavioral lab is a separate developer aid, not an acceptance gate. Read [hardware fidelity contract](https://github.com/baghdadhost-wq/G2-Virtual-Lab/blob/5bd22a3b8ea5bd83f6ead770405ecfd7ea9ef5e4/HARDWARE_FIDELITY.md). Lab ceiling correction at 5bd22a3b8ea5bd83f6ead770405ecfd7ea9ef5e4 rejects cache >320 KiB, reference /45 data capacity, not physical total RAM or universal allocator limit; no native board or firmware change. H016/H017 remain priority. Full physical parity needs measured references; no arbitrary firmware guarantee. CI for correction pending at this checkpoint.
