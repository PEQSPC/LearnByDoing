# Branch Strategy

## Flow

```
feature/* ──┐
fix/*       ├──► develop ──► main
chore/*  ───┘
```

## Branch Naming

| Prefix | Use |
|---|---|
| `feature/` | new functionality |
| `fix/` | bug fixes |
| `chore/` | tooling, deps, config, refactors |
| `docs/` | documentation only |
| `release/` | version bump before merging to main |

## Rules

- Never commit directly to `main` or `develop`
- All work branches off `develop`
- `develop` → `main` only via a `release/*` branch or pull request
- `main` always reflects production-ready code

## Changelog Policy

Every merge into `develop` must include a changelog entry in `CHANGELOG.md` following [Keep a Changelog](https://keepachangelog.com) format:

```markdown
## [Unreleased]
### Added
- short description of what was added

### Fixed
- short description of what was fixed

### Changed
- short description of what changed
```

When releasing, rename `[Unreleased]` to the version (e.g. `[1.2.0] - 2026-06-03`) and open a new `[Unreleased]` section above it.

## Commit Message Format

```
type(scope): short description
```

| Type | Use |
|---|---|
| `feat` | new feature |
| `fix` | bug fix |
| `chore` | tooling/deps |
| `docs` | documentation |
| `refactor` | code restructure |
| `test` | tests |
