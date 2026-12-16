# Planning readiness and consolidated ERDs — 27 October 2026

User scope: finish the consolidated system ERDs, explain the next step, and
apply the attached actor-driven development-initialization prompt using
judgment without asking routine questions. The attachment explicitly says
planning and implementation preparation; no application implementation is
performed. Its 20,489 bytes end mid-item in section 5.6 and are preserved exactly
under `docs/research/development-initialization-2026-10-27/`.

Read current workspace/project standards and commit SOP; CREAMS AGENTS/CLAUDE
were consulted read-only to confirm shared message policy, without starting
CREAMS work or importing its roles/authentication. Reviewed current BAiTI
source, normative schema/architecture and existing actor/financial scope.
The 22/26 October analyses and direct scope/budget answers remain in force.

Outputs:

- [ERD pack](../../database/consolidated-erd/README.md): one module map plus eight
  detailed diagrams, local viewer, SVG/PNG, Mermaid/DOT and complete model/dictionary.
  It covers all 26 authored relations and 41 proposed logical additions across
  core, later and deferred scopes. No implied requirement to implement all 67.
- [Actor-driven readiness](../../plans/IMPLEMENTATION_READINESS_2026-10-27.md),
  [actor register](../../plans/ACTOR_REGISTER_2026-10-27.md) and
  [structured registers](../../plans/READINESS_REGISTERS_2026-10-27.json): 26
  actors with ownership/inputs/outputs/access/failure/verification fields, 26
  functional requirements, 12 NFRs and 12 decisions, plus traced work packages.
- [Readiness verification](../../audits/readiness-2026-10-27/VERIFICATION.json)
  and [render/source checks](../../audits/consolidated-erd-2026-10-27/RENDER_VERIFICATION.json).

Generation uses bundled local Graphviz WASM and sharp, with no online diagram
upload or package installation. Mermaid notation was checked against its
official syntax reference; sources are generated from the common model but
not executed by a separate Mermaid runtime. Rendering initially exposed an
HTML-label empty-cell defect, which was repaired; final generation rejects all
Graphviz warnings/errors and checks expected rendered entity counts. Existing
field names were corrected to actual SQL before final output. This changes
only the diagram generator, not application files.

Fresh environment evidence: `mvn -o test-compile` exit 0, BUILD SUCCESS in
4.737 s, 56 Spotless-clean/cached Java sources, existing classes up-to-date;
tests compiled/checked but **not executed**. Docker version query exit 1:
client 29.5.3 cannot connect to `dockerDesktopLinuxEngine`. No container,
database, migration or application boot was performed.

Current HEAD remains `ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df`, main, already
dirty. Anep inputs, application/infra and blueprint files are protected by
fresh task hashes. Existing V18 working-tree correction and other local work
are preserved. Documentation/navigation updates describe proposals and actual
limits. No auto-commit, push, deployment, purchase or stakeholder message.

Readiness: planning baseline and design are reviewable; F0 authoring is the
next bounded engineering package. Runtime proof is Docker-gated; P03/P04 tests,
P05 and G-RLS remain unfinished. Business/provider/safety/operating decisions
block only their affected real-data/production slices. No questions were sent,
no owners were invented and no independent reviewer approval is claimed.
