# PEQSPC WORKSPACE TO LEARN NEW STUFF

## my persona

Backend Developer(typescript fuck javascript and use Programaçao orientada a objetos) with experience with react and material in front-end,entering in the devops world with the full roadmap learn by Maria Lazara
Open source projects that i have a eye on -> backstage and kratix
learning how to use skills
learning if TDD is a good way to create fucking things
could we say that this repo is the brain that peqspc haves ?
the monorepo brain repo :=)
linux is better than windows but i use windows because i dont know
ubuntu fan
LEARNING KUBERNETES with linode cluster and a kind cluster on wsl
firefox or brave for browser brother ??
akita is the best youtuber to talk about AI was there that i saw TDD is better with AI
get attention with folder struture
use bruno has the thing we does

## tools to run this project

nvm (node version manager)
node js 24
using wsl 2.0
using claude code to use the skills
using lobehub to download skills
vscode extensions that i use

## videos that i saw

[https://www.youtube.com/watch?v=30LWjhZzg50&t=1481s](Learn TypeScript – Full Tutorial)

Public repo attention.

## branch strategy

```
feature/* ──┐
fix/*       ├──► develop ──► main
chore/*  ───┘
```

### branch naming

| prefix | use |
|---|---|
| `feature/` | new functionality |
| `fix/` | bug fixes |
| `chore/` | tooling, deps, config, refactors |
| `docs/` | documentation only |
| `release/` | version bump before merging to main |

### rules

- never commit directly to `main` or `develop`
- all work branches off `develop`
- `develop` → `main` only via a `release/*` branch or pull request
- `main` always reflects production-ready code

## changelog policy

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

### commit message format

```
type(scope): short description

feat(api): add calculator endpoint
fix(auth): handle expired token
chore(deps): upgrade express to v5
```

types: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`


## Github Pages Mkdocs

mkdocs gh-deploy