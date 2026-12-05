# Resume this G2 project

Project boundary (explicit user instruction): write only to G2-Virtual-Lab, G2-Development-Hub and, after hardware dependencies, Faceclaw-Extended. **Never modify baghdadhost-wq/Even-G2.** It is a separate project.

1. Read AGENTS.md, WORK_QUEUE.json, HARDWARE_STAGES.json, task-state.json, HANDOFF.md and projects.lock.json. Read current peer HEADs and actual workflow jobs/logs, not just run summary or old conversation.
2. Reconcile pending CI per job. Preserve exact revision/run/job, result, scope and known failure. Update queue before ending every session. Never mark pending as successful.
3. Pick several independent ready tasks across stages; isolate source, model and tests; no duplicate work unless a named regression is needed. Continue other lanes when one fails. No guessing physical behavior or changes to board resources to accommodate firmware.
4. Serialize common-board integration, require sequential acceptance via hardware-gate.cjs, and leave H020-H022 gated until the required evidence is verified. Later research is allowed without early stage certification.
5. Keep all code/checkpoints in the permitted repositories; do not mix or alter Even-G2. No flashing, vendor image publication, private trace exposure or authorization bypass.

Latest checkpoint: Lab 0ebe1a3046dfd4e3918c20ac1d45358fd84f2b94; prior matrix 47536740878 all five passed, corrected UART RX 34, timeout 49, PMIC IRQ 83, watchdog pending 2 and reset gate 4. Hub queue validation 47536874856 passed. New independent runs 47537978192 (IMU threshold, watchdog negative, recovery power) and 47537978343 (GPU ring lifecycle). Reconcile actual CI; run node scripts/work-queue.cjs before selecting tasks. All physical qualification remains open.
