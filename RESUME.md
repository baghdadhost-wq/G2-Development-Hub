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


## Consolidated independent hardware batch
Prior firmware 47571489434 native regression passed. Lab b0023e573730bb73fec910147be3b7ed6089d18a: actual 47635252265 all five jobs succeeded; 146036781749 board classified 23 PC differences across 8 owners, 146036781752 security lexical inventory empty (TrustZone unknown), 146036781697 UART enable 64 checks, 146036781724 PMIC ADC/config 310, 146036781470 recovery MRAM 60 including 8 atomic rejections. All 16 host tests per job passed; no physical or shared-board proof. Lab cb35fb41e342bbb6cff3266c5776b0c13b07dff5: actual 47635339871 / 146037060440 guest ring executed 72 M55 instructions, one accepted state-only list, two rejected submissions, completion/ack exact, zero CFSR/HFSR; test-only MMIO and no raster. All four workflows passed. Lab 5f01378672fd1d6bae137b3100d5061f10e1e340: frozen IMU configuration and source evidence boundary audit queued in 47635522110; remaining regressions recorded in queue. No Faceclaw-Extended or Even-G2 changes, no production board changes, no signed firmware/physical acceptance. S00 remains the only accepted stage. Storage semantic consumption, two physical panels, native BLE/FPC, security attribution and reset remain gated by missing independent inputs.


## Final consolidated batch follow-up
47635522110: reference boundary audit 146037649058 passed; storage, BLE, reset, touch, panel sources pinned, native/private evidence not reproduced. IMU config 146037649351 failed at REPL load because frozen identity lacks initialIregReady; no assertions executed. Candidate 5ffe9a6545bb196ba105219d052727675692138d replaces only the complete IMU identity namespace in disposable copies with exact pinned public source, preserves frozen failure, board and test body unchanged. New 47635746186 pending; latest regressions tracked. Previous regressions 47635522068/054/014/035 all passed. No physical or production board promotion; S00 only accepted. Even-G2 and Faceclaw-Extended untouched.


## Final batch actual results
5ffe9a6545bb196ba105219d052727675692138d: IMU identity candidate 47635746186 / 146038378149 passed 32 configuration assertions plus 16 host tests. Frozen baseline constructor failure preserved; only disposable source namespace replaced. All five workflows completed successfully (47635746176, 47635746179, 47635746182, 47635746186, 47635746187). No pending lab jobs from this batch. No physical/production board promotion; S00 only accepted. Next blocked work: independently justify exact physical board contracts, capture storage/dual-panel/BLE/FPC/reset/touch evidence. Do not treat successful diagnostics as full qualification or start H020-H022 prematurely. Even-G2 and Faceclaw-Extended unchanged.


## Merged batch 1 — new independent lanes
Lab a43c58fdcc30a32ab2ff0dba7e9327f64e715560: guest grayscale raster (test-only MMIO, 4 pixels and neighboring guard bytes); IMU FIFO GPIO INT1 using exact frozen GPIO owner + public component; PMIC BUCK digital registers; Ambiq datasheet section 5.3.1 security contract, no configured attribution claim. Actual runs pending in WORK_QUEUE.json. Prior central 47635840247 failed in test fixture assuming at least one pending task; fixed negative test to construct its own pending case even when real queue empty. No acceptance change, physical claim, production board change, Faceclaw-Extended or Even-G2 writes. All prior scoped successes preserved.
