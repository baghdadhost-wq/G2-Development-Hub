# G2 Development Hub
Central coordination for [G2-Virtual-Lab](https://github.com/baghdadhost-wq/G2-Virtual-Lab) (MIT) and [Faceclaw-Extended](https://github.com/baghdadhost-wq/Faceclaw-Extended) (GPL-3.0). The repositories remain independent and keep their licenses. This MIT hub includes orchestration only, not copied GPL code, firmware or device data.

## Start here
- [MASTER_PLAN.md](MASTER_PLAN.md): shared roadmap and priorities.
- [task-state.json](task-state.json): cross-project task graph; detailed implementation state stays in each peer.
- [projects.lock.json](projects.lock.json): exact candidate commits, not a release.
- [HANDOFF.md](HANDOFF.md): current checkpoint and exact blockers.
- [AGENTS.md](AGENTS.md): rules for coding agents.
- [RELEASE_POLICY.md](RELEASE_POLICY.md): separate CI, IPA, signing and physical gates.

## Run
Node 22+, Git, no npm dependencies in the hub.
`node --test scripts/core.test.cjs` validates the lock, graph and evidence gate.
`node scripts/status.cjs` reads exact-commit public Actions results and main drift, writes reports/status.json and reports/status.md. Add --require-green to fail on missing/failed/pending workflows. Report generation alone can pass when peers fail.
`node scripts/checkout.cjs workspace` checks out both pinned commits into new directories without overwriting existing ones.
In Actions, **Central project status** produces a report on each main push or manual run. **Unified pinned qualification** can manually run both host test suites and fresh cross-repo fixtures, then require green peer workflow evidence. iOS compilation, unsigned IPA artifacts and firmware emulation remain in the peer workflows; the hub checks their evidence and links, does not pretend to build them itself. No scheduled polling, PAT, cross-repo writes or automated release.

## العربية
هذا هو مركز إدارة المشروعين. يبدأ التطوير من HANDOFF.md، وتبقى الأكواد والاختبارات الأصلية في المستودعين. لا يتم اعتماد أي إصدار قبل التحقق من نتائج فعلية للإصدار المحدد.
## Integration audit
Read [INTEGRATION_AUDIT.md](INTEGRATION_AUDIT.md) and [integration-audit.json](integration-audit.json) for scoped verified work, evidence and gaps. Unified pinned qualification also runs on changes to lock, audit manifest or workflow. It requires the separate dependency audit workflow to be green (not zero vulnerabilities). Exact audited code pins intentionally precede documentation-only peer commits.

## Primary firmware goal
[FIRMWARE_GOAL.md](FIRMWARE_GOAL.md) is the acceptance contract and current priority; native exact candidate execution comes before companion-only feature expansion.
