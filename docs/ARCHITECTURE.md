# Architecture

Read Only View supports desktop and mobile Obsidian 1.10.3+. It protects Markdown
editing locally, without network requests. This is an editor safeguard, not
filesystem permissions or an access-control boundary.

## Modules

All module paths below are under `src/`.

| Area | Responsibilities |
| --- | --- |
| `main.ts`, `plugin-commands.ts`, `command-controls.ts` | Lifecycle, host events, composition and stable commands |
| `rule-state.ts`, `plugin-settings.ts`, `plugin-types.ts` | Canonical rules, defaults, migration and compatibility projections |
| `matcher.ts`, `path-utils.ts`, `rule-limits.ts` | Normalization, compiled matching and effective rule limits |
| `rule-source.ts`, `source-input-limits.ts` | Vault paths, Obsidian URLs and contained desktop path imports |
| `enforcement.ts`, `editor-readonly.ts` | Reading view transitions and CodeMirror protection |
| `workspace-events.ts`, `popover-observer.ts`, `window-ownership.ts` | Coalesced host events, document observation and owned scheduling |
| `settings-lifecycle.ts` | Serialized persistence, rollback and replay |
| `settings-tab.ts`, `settings-general.ts`, `settings-rule-editor.ts` | Shared settings controls and rule drafts |
| `rule-diagnostics.ts`, `settings-path-tester.ts` | Diagnostics using the same effective matcher |
| `path-context-menu.ts`, `note-rules.ts`, `folder-rules.ts` | Lock/Unlock and rule transformations |
| `read-only-explanation.ts`, `read-only-status-modal.ts`, `explorer-indicators.ts` | Status explanations and optional visual indicators |

UI support modules preserve focus and disclosure state; `settings-welcome.ts`
handles onboarding and `debug-log.ts` redacts paths by default. `styles.css`
contains styling. `main.js` is generated from `src/main.ts`.

## Lifecycle and enforcement

Loading restores settings, composes services, registers the editor extension,
commands and host events, observes popovers, adds Settings and applies protection
to open Markdown leaves. The welcome modal is offered only when stored data was
absent. Workspace events coalesce; manual reapply requests an immediate pass.

Reading view enforcement serializes transitions and rechecks the original view,
path, current matcher decision and workspace membership before deferred writes.
Navigation, exclusions, disable and unload invalidate stale work. Preview writes
preserve view metadata and retain a fallback for older host call forms.

The editor guard resolves the editor's own file through `editorInfoField`.
Protected editors receive CodeMirror read-only/editable facets and a change filter.
Selection-only and explicitly remote transactions pass; ordinary document edits
and undo/redo are blocked. Keyboard, paste/drop and pointer/focus guards complement
Reading view enforcement. Settings changes reconfigure existing editors.

Unload disposes controllers, events, observers, timers, retries and animation frames.
Scheduling and cancellation belong to the originating document/window, including
popouts. Host DOM assumptions for popovers and Explorer remain isolated and guarded.

## Settings persistence and migration

Every mutation enters `changeSettings` and modifies only its supplied draft.
Mutations must be replayable. Optimistic changes are saved in order using isolated
snapshots. Failed writes are removed, subsequent changes replay over committed
state, and consumers receive the restored settings without replacing object identity.

`rule-state.ts` owns canonical source-aware entries and legacy compatibility arrays.
Nonempty entry lists are authoritative; absent/empty lists fall back to legacy
rules. Persisted system imports retain portable vault-relative paths. Disabled
rules remain stored. UI drafts and debounce work belong to their Settings session.

## Matching and precedence

1. Disabled protection or a non-Markdown file is editable.
2. An enabled matching Exclude makes the file editable.
3. All Markdown files mode protects the remaining Markdown files.
4. Otherwise, an enabled matching Include protects the file.

Literal prefix matching is the default; optional glob mode supports `*`, `?` and
`**`. Imported notes match exactly. Rule selection enforces shared input/rule caps;
unresolved and disabled entries do not consume effective limits. Enforcement,
Explorer indicators, explanations and Path tester reuse the compiled matcher.
Settings revisions rebuild matching only when matching inputs change.

## Compatibility and constraints

Settings use guarded declarative APIs on 1.13+ and a legacy renderer on 1.10.3–1.12.x.
Installed API types do not raise the runtime baseline. Keep Node/Electron APIs
outside runtime code; new absolute path imports require the desktop adapter,
while already resolved rules work on mobile. Preserve command IDs.

Transactions bypassing CodeMirror filters, external programs and other plugins
can still change files. Non-editor hover/embed contexts may lack a usable leaf.
Mock tests do not establish current mobile, popout or host DOM compatibility.

See [CONTRIBUTING](../CONTRIBUTING.md) for builds, automated integration tests,
public CI, website development and offline analytics. User-facing behavior is
explained in [README](../README.md).
