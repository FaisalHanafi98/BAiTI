# BAiTI Performance Scripts (k6)

Aligned with [06_TESTING_STRATEGY.md §7](../docs/blueprint/06_TESTING_STRATEGY.md#7-performance--stress-testing-milestone-m5-pre-go-live).

## Scripts

| Script | Profile | Target Assertions |
| --- | --- | --- |
| `k6/load.js` | `50` VUs for `10m` | `http_req_failed < 1%`, reads `p(95) < 200 ms` |
| `k6/stress.js` | Ramp `50 -> 100 -> 150 -> 200` VUs | Locate saturation knee without crashes or pool leaks |
| `k6/soak.js` | `20` VUs for `2h` | No Hikari pool exhaustion, stable JVM heap |

## Running Against a Target Environment

```bash
k6 run \
  -e BAITI_BASE_URL=https://staging.example.invalid \
  -e BAITI_TENANT_SLUG=baiti-staging \
  -e BAITI_EMAIL=manager@staging.example.invalid \
  -e BAITI_PASSWORD=... \
  perf/k6/load.js
```

Note: Do not run unapproved load tests against production or shared developer databases. See [docs/testing/PERF_BASELINE.md](../docs/testing/PERF_BASELINE.md) for local vs deferred staging benchmark scope.
