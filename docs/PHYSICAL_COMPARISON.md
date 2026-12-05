# Physical comparison preparation (S08; NOT qualified)
This project's permitted repositories are G2-Virtual-Lab, G2-Development-Hub and Faceclaw-Extended. Never modify Even-G2. Do not open, flash, reset to factory, modify or bypass security on a device to obtain evidence. No vendor firmware, personal content, serial numbers, BLE addresses, keys or private captures in Git. This checklist is not a request to perform destructive tests.
## Evidence levels
- Public manufacturer specification: advertised product or reference chip only.
- Independent sample documentation: sample identity, not proof of user's revision.
- Synthetic diagnostic: exact emulator revision and test, not physical measurement.
- Non-invasive observation: device firmware version, app version, externally observed behavior under recorded conditions.
- Authorized bench measurement: independent measurement using appropriate equipment and a separate approved procedure; not required of the user now.
## Comparison matrix (all actual device measurements pending)
| Area | Required independent evidence | Comparison limitation |
|---|---|---|
| CPU/RAM/NVM | Installed revision, per-temple capacities, alias/security configuration | Reference datasheet and emulator tests do not prove actual configuration |
| Clock/reset | Measured clock domains, reset sources, retention and interrupt latency | MIPS and virtual-time fixtures are not physical frequencies |
| GPU/panel | Both optical outputs, independent frame timing, panel interface and rendering behavior | SDK canvas is not optical resolution; fallback frame is not complete display |
| Communication | Both roles, physical FPC topology and protocol; BLE controller identity and behavior | UART isolated tests do not establish FPC wiring or Bluetooth |
| Sensors/touch | Installed parts, events, bus and IRQ provenance | Synthetic FIFO packets are not sensor measurements |
| Power | Sleep/wake, charge state, operating conditions, measured current where authorized | Virtual power responses are not battery consumption |
| Stock/recovery | Exact authorized firmware identity, full runtime, verified safe recovery evidence | Boot-to-frame is not full operational acceptance; no flash from CI |
## Redacted observation record
Record test ID, UTC time, firmware and app version, hardware revision if known, test conditions, procedure reference, observation units, raw evidence digest if authorized, emulator commit/run/job, comparison and uncertainty. Unknown fields remain unknown; no guessed numbers. Store sensitive raw evidence privately outside repositories. Require independent review before any S08 acceptance.
