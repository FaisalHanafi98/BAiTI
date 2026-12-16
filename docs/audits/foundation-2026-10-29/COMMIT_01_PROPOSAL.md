# First new local commit — completed

Approved by the owner after the Humanizer revision and committed locally as
`3c78d92` on `test/native-postgres-harness`. No remote configuration, push or
GitHub PR was made. The owner clarified that PRs should deliver meaningful
outcomes: this correction belongs with the related native PostgreSQL foundation
work, rather than being published as a standalone PR.

The owner accepted the first draft's message but requested a Humanizer review
before committing. The revised text below applies the canonical local writing
guide and the archived `blader/humanizer` source. The commit scope is unchanged.

GitHub repository: https://github.com/FaisalHanafi98/BAiTI (currently public).
Its main branch has the independent root commit
`16d262180fb3710c14a32bbac5b48707c7592ba4` with README.md and LICENSE.
Before this commit, the local repository had 11 commits, ending at
`ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df`.
This proposal adds a focused commit to the local history. Reconciling the two
histories and publishing them require a separate reviewed step; no force push
or history replacement is proposed.

## Exact scope

1. `backend/src/main/resources/db/migration/V18__complaint_updates.sql`: the
   existing actor-column correction and actor index, preserved unchanged.
2. `docs/blueprint/04_DATABASE_DESIGN.md`: only the complaint actor's `user_id`
   references, index and deviation-register entry. Stage these hunks alone;
   the same file's V29 policy changes are excluded.
3. `docs/ai-context/06_TESTING_EVIDENCE/2026-10-29_complaint_actor_baseline.md`.

Native harness, scalar mappings, role-permission mapping, V29, research,
archives, generated diagrams, runtime binaries/data and credentials are outside
this commit. The next implementation commits will be reviewed separately.

## Exact proposed message

```text
Fix(Database): Correct the complaint history actor column.

Project: BAiTI
Date: 29 October 2026
Task:

Fix the duplicate updated_by column in V18.

V18 used updated_by for both the complaint actor and the nullable audit
field. Keep the existing correction that uses user_id for the actor and
adds its index. Update the schema blueprint to match the JPA mapping and
record the test evidence. The private test databases already use these
V18 bytes; their applied migration history is unchanged.

Verified that:

1. git diff --check passes for the migration and schema blueprint.
2. The 29 October clean-source run applied V1–V28 on PostgreSQL 16.15 and
   passed 55 tests without failures, errors or skips. That run includes
   native harness changes reserved for a separate commit.
3. The actor column matches ComplaintUpdate's user_id association.

Fresh databases can create complaint history with separate actor and audit
fields. Other environments' migration histories have not been checked.
Full tenant isolation, hosted CI and deployment still need verification.
```

Approval covered only this exact message and scope. No active Git hooks were
configured; the canonical staged secret scanner and staged whitespace checks
were run explicitly and returned zero. No hook was bypassed. Approval did not
authorise a push or changing the repository's visibility.
