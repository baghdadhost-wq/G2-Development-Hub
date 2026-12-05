# Current handoff
Read AGENTS.md, MASTER_PLAN.md, projects.lock.json, task-state.json; inspect current peer main and CI before changing code. This hub is a newly initialized MIT repository. Do not clone code into it or overwrite peer histories.

Candidate pair:
- Lab 15ca284458a8911a11af4916f986601221c1db85: behavioral 47507003253, firmware qualification 47507003268, pinned peer compatibility 47507003293 all succeeded. The last uses an older peer pin; not proof of latest pair.
- Faceclaw 4ca9565d204999e2dbec342dff626962f6ecc788: [Tests 47507066935](https://github.com/baghdadhost-wq/Faceclaw-Extended/actions/runs/47507066935) failed (JavaScript 1 regression: ICU-less Android runtime rejects Unicode property escapes in graphics/textwrap.ts; Kotlin plugin 2.4.20 not resolved from Gradle repositories). EvenHub/stats passed. [iOS 47507066823](https://github.com/baghdadhost-wq/Faceclaw-Extended/actions/runs/47507066823) reached host regression and stopped on same regex guard. Xcode 26.4.1 selection succeeded; no IPA. Secret scan 47507066868 passed.
- Earlier fresh peer test run 47505575193 passed 6/6 on older exact revisions; does not qualify this pair.
Next: H002 replace property escape with ICU-independent codepoint ranges, preserve test; H003 investigate pinned dependency resolution (previously passed, do not blindly downgrade); rerun. Update peer handoffs and hub pins deliberately after review. H011 audit dependencies. No physical device access or firmware modifications.
Two-phone remote emulator explicitly deferred until core completion.