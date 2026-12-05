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
