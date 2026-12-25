---
name: secure-code
description: Security rules for writing and reviewing code, by OWASP Top 10 (2025), plus keeping private data (secrets, customer data, project and people names) out of code, logs, commits and public files. Use when writing, changing or reviewing APIs, handlers, database queries, file or command handling, login, uploads, imports, scripts or migrations, when asked for a security or OWASP check, and before publishing anything.
---

# Secure code

## How to use it

- **Writing:** apply the lines that fit the change. Don't add guards for cases that cannot happen.
- **Reviewing:** go through every category that the diff touches. Report each problem as `file:line`, category, input -> what goes wrong, how confirmed, fix. Follow the data from where it enters to where it is used; a match on a word is not a finding.
- End a review with the categories checked, the ones that did not apply, and what could not be checked. "No findings" is not proof the code is safe.
- A stricter rule in the project's own rules file wins.

## OWASP Top 10 (2025)

**A01 Broken access control**
- Check on the server, in every handler: is this role allowed, and does this record belong to this user or tenant? Deny by default.
- Take user and tenant ids from the verified session, never from the request body. An id in a parameter needs an ownership check.
- A URL or host built from input: allow-list it (SSRF), and check where redirects lead.

**A02 Security misconfiguration**
- No debug mode, stack traces or detailed errors in production responses. No default accounts.
- CORS: never `*` with credentials. Set security headers. Internal endpoints and API docs are not public without login.

**A03 Software supply chain failures**
- Add only well-known, maintained packages, pinned with a lock file. No package for trivial code.
- Ask for a vulnerability scan (`govulncheck`, `pip-audit`, `npm audit`) when dependencies change.

**A04 Cryptographic failures**
- No keys or passwords in code; read them from the environment or a secret store.
- Passwords: argon2 or bcrypt. Random secrets: the crypto generator, never the ordinary one.
- TLS for outside calls, with certificate checks on.

**A05 Injection**
- SQL: bound parameters only. Names that cannot be bound (table, column, sort order) come from an allow-list.
- Commands: argument lists, no shell string built from input.
- Escape output in HTML. Resolve file paths and check they stay inside their root.

**A06 Insecure design**
- Validate type, length, range and allowed values where data enters.
- Limit size, rows and rate for uploads, imports and expensive calls.
- Business rules are enforced on the server; the client only helps the user.

**A07 Authentication failures**
- Verify a signed token's signature, expiry and algorithm (reject `none`). Short lifetimes, safe refresh.
- Rate-limit login. The same message for a wrong user and a wrong password.

**A08 Software or data integrity failures**
- Never load untrusted data with something that can create any type (`pickle`, `yaml.load`).
- Verify downloaded files. Use a transaction for writes that belong together.

**A09 Security logging and alerting failures**
- Log failed logins, refused access and admin or data changes, with user id and request id.
- Never log secrets or personal data.

**A10 Mishandling of exceptional conditions**
- Handle every error; no ignored `err`, no empty `except`. When a check itself fails, refuse.
- Roll back on failure. Generic message to the client, detail in the server log.

## Private data

Private: secrets, customer and personal data, and also **names**: projects, companies, teams, people, servers, buckets, internal addresses and paths.

- Never put them in anything public or shared outside the project: skills, templates, examples, retros, issues, commit messages, web searches, requests to outside services.
- Describe by kind instead: "a backup product", "another team", "a customer's server". Check that the description does not give the name away.
- Examples and test data use made-up names (`example.com`, `shop-api`), never a real record with a few letters changed.
- Before publishing, read the whole text that goes out, not only the new lines. In a repo with a private-name check, run it and never bypass it.
- Found something already published: tell the owner what and where. Removing it from the current files leaves it in the git history; a leaked secret must be replaced, not only deleted.
