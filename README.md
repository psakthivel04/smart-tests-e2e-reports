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

Flag order does not matter: `--from-github-actions` and `--target` are accepted both before and
after the profile name (`smart-tests subset <profile> --help` lists both). The Jenkins POC puts them
before, `smart-tests-demo` puts `--target` after. What does *not* exist is `--observation` on
`subset` — it is only an option of `record session`, which is why
`No such option '--observation' for 'playwright' command` was the original failure.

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

- `SMART_TESTS_TOKEN`. Inlined in the workflow as `v1:cloudbees/urr:...`, in the style of
  `smart-tests-demo/.github/workflows/ci.yml`. This token is valid **against the local mothership
  only** — it 401s against production. This repo is private; if it is ever made public, move the
  token to a repo secret and rotate it.
- **this repo linked to the `cloudbees/urr` workspace** in the environment you target. In the local
  database this row already exists (`github_app_repository_workspace_relations`, installation
  `164011437`, `is_linked` and `is_pts_target` both true). The token only decides where sessions are
  created; ingest matches the artifact to a workspace through the repo link.
- repo variable `SMART_TESTS_BASE_URL` when targeting anything other than production, e.g. a public
  tunnel to a locally running mothership. It is already wired into the workflow env, so no workflow
  change is needed to retarget.

### Targeting a local mothership

The new report parsers only exist in a mothership build, so validating them means pointing this repo
at an instance running that build:

1. Expose the local intake publicly (GitHub-hosted runners cannot reach `localhost`). Currently
   `ngrok http 8090`.
2. Set the repo variable `SMART_TESTS_BASE_URL` to the ngrok URL. **Re-set it whenever ngrok
   restarts**, since a free ngrok URL changes each time.
3. Ingest is webhook-driven: `GithubActionsWebhookController` receives `workflow_run` at
   `POST /intake/github_app_events`, then downloads the artifact from GitHub with an App
   installation token. So the GitHub App's **webhook URL must also point at the tunnel** — the
   `SMART_TESTS_BASE_URL` variable only redirects the CLI's subset call.

The upload steps use `if: always()` (as the demo does) so the report is still uploaded when the
intentional test failure makes the test step fail.
