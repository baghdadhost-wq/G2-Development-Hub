# Resume this G2 project

Project boundary (explicit user instruction): write only to G2-Virtual-Lab, G2-Development-Hub and, after hardware dependencies, Faceclaw-Extended. **Never modify baghdadhost-wq/Even-G2.** It is a separate project.

1. Read AGENTS.md, WORK_QUEUE.json, HARDWARE_STAGES.json, task-state.json, HANDOFF.md and projects.lock.json. Read current peer HEADs and actual workflow jobs/logs, not just run summary or old conversation.
2. Reconcile pending CI per job. Preserve exact revision/run/job, result, scope and known failure. Update queue before ending every session. Never mark pending as successful.
3. Pick several independent ready tasks across stages; isolate source, model and tests; no duplicate work unless a named regression is needed. Continue other lanes when one fails. No guessing physical behavior or changes to board resources to accommodate firmware.
4. Serialize common-board integration, require sequential acceptance via hardware-gate.cjs, and leave H020-H022 gated until the required evidence is verified. Later research is allowed without early stage certification.
5. Keep all code/checkpoints in the permitted repositories; do not mix or alter Even-G2. No flashing, vendor image publication, private trace exposure or authorization bypass.

Latest checkpoint: Lab 39c73f3fc40cfa19e9d234f071263d37dfe3a491; reviewed 7dbfe324b9b896d44b4be3acaa59eaee84eefe21: 47539126740 UART1/2/3 failed after 100000 guest instructions each, no CFSR/HFSR/guard errors, no IRQ/TX; 47539126707 coupling inventory passed (lexical only). Regression runs 47539126656/649/627 all jobs passed. New isolated UART state diagnostic committed; CI run ID not yet visible at checkpoint, discover exact revision before marking pending/success. No physical qualification or production board changes.

Latest checkpoint superseding prior: e8437a5da24d1a677088f906772eb56918a8fbd9; review 47571447523 (original diagnostic snapshots), 47571489480 (new TX-only cases) and pending regressions in WORK_QUEUE.json. The original guest assumes an enable-time TX quirk explicitly disabled by the frozen model; do not change hardware to make it pass. Coupling inventory has 23 differing attributes. No acceptance promotion.

Latest reviewed checkpoint: e8437a5da24d1a677088f906772eb56918a8fbd9; 47571489480 TX-only UART1/2/3 all passed (88 instructions, 2 bytes and 2 IRQs each); historical 47571447523 failed as expected for disabled enable-time quirk. Review latest firmware regression 47571489434 and proceed with independent board-coupling classification/GPU/storage/security work. No physical qualification.
