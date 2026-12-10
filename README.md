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

Each job first runs:

```
smart-tests subset --from-github-actions --target 80% <profile> [tests...] > filter.txt
```

That creates the test session with `cli_profile` stamped, so the webhook's inline ingest parses the
artifact with the explicit profile instead of sniffing.

Note the flag order: `--from-github-actions` and `--target` belong to `subset`, so they must come
*before* the profile name. Putting them after it fails with
`No such option '--target' for '<profile>' command`. There is no `--observation` option on `subset`
(it only exists on `record session`).

Each job then runs only the tests in `filter.txt`, following the same shape as the Jenkins POC
(`smart-tests-jenkins-poc/Jenkinsfile`), which does:

```
smart-tests subset --from-jenkins --target 80% maven src/test/java > filter.txt
cat filter.txt
mvn test -Dtest=$(paste -sd, filter.txt)
```

How each runner consumes the filter (per the CLI integration docs):

| Runner | Run command |
|---|---|
| go-test | `go test -v -run "$(cat filter.txt)" ./...` (output is a `^A$\|^B$` regex, so quote it) |
| vitest | `npm test -- $(cat filter.txt)` (file paths, unquoted for word splitting) |
| rspec | `bundle exec rspec $(cat filter.txt) --format RspecJunitFormatter --out ...` |
| behave | `behave --junit -i "$(cat filter.txt)"` (regex of feature file names, so quote it) |
| playwright | `npx playwright test $(cat filter.txt)` |

If `filter.txt` ends up empty (for example the subset API is unreachable and the CLI's default
`--fallback-mode=run-all` kicks in), every one of these degrades to running the whole suite rather
than nothing, which is the safe direction for this repo.

Note that subsetting is now active rather than observation mode, so a job may not run every test.
Each suite here is a single file, so in practice the subset keeps it, and the intentional failure
and skip still reach the report.

Requires:

- repo secret `SMART_TESTS_TOKEN` (workspace API token for the workspace the repo is linked to)
- optional repo variable `SMART_TESTS_BASE_URL` to target a dev/staging intake
- the repo linked to that workspace in the Smart Tests UI
