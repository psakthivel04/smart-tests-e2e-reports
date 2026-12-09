# smart-tests-e2e-reports

Throwaway repo for manually testing GitHub App test-report ingestion end to end, limited to the
report dialects newly added in mothership (not pytest / jest / maven, which already existed).
Each job in `.github/workflows/upload-reports.yml` runs real tests (one intentional failure and
one skip each) and uploads the report via `smart-tests-results-upload-action`.

| Job | Runner | Profile exercised |
|---|---|---|
| go-test | `go test` + go-junit-report v2 | `go-test` (subtest splitting) |
| vitest | vitest JUnit reporter | `vitest` |
| rspec | rspec + rspec_junit_formatter | `rspec` |
| behave | behave `--junit` | `behave` (feature file from suite name) |
| playwright | playwright JUnit + JSON reporters | `playwright` (XML wins over JSON) |

## Setup for the subset step

Each job first runs `smart-tests subset <profile> --from-github-actions --observation`. That creates
the test session with `cli_profile` stamped, so the webhook's inline ingest parses the artifact with
the explicit profile instead of sniffing. Requires:

- repo secret `SMART_TESTS_TOKEN` (workspace API token for the workspace the repo is linked to)
- optional repo variable `SMART_TESTS_BASE_URL` to target a dev/staging intake
- the repo linked to that workspace in the Smart Tests UI
