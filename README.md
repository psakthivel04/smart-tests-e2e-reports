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
