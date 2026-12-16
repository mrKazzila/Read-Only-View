# Security policy

## Reporting a vulnerability

Use GitHub's [private vulnerability reporting form](https://github.com/mrKazzila/Read-Only-View/security/advisories/new) for this repository. Private vulnerability reporting is enabled.

Include the plugin and Obsidian versions, platform, impact, and minimal reproduction steps using synthetic notes. Do not include credentials, personal vault contents, or unnecessary local paths. Avoid disclosing vulnerability details in public issues before the maintainer has reviewed the report.

For ordinary bugs or questions, use [GitHub Issues](https://github.com/mrKazzila/Read-Only-View/issues). If the private form becomes unavailable, open an issue asking for a private reporting channel without including vulnerability details.

## Scope and versions

Please reproduce reports on the latest published plugin release where possible and state any older affected versions. Fixes are delivered through new releases; older versions have no guaranteed backport support.

Read Only View helps prevent accidental editing in Obsidian. It does not change filesystem permissions, encrypt notes, or provide an access-control or security boundary. Other plugins, external programs, and users with filesystem access can still modify files. Normal plugin operation evaluates rules locally without network requests; website analytics tooling is separate from the plugin runtime.
