# Security

## Reporting a vulnerability

Please report security issues privately to the repository maintainer. If
GitHub's private vulnerability reporting is enabled for this repository, you
can use that channel. Do not include passwords, access tokens, or other
secrets in a public issue.

## Security model

This is a static browser game. It does not have a server, account system, or
game-data service. The Content Security Policy in `index.html` restricts the
page to its own scripts, data images, and the blob worker used for custom AI;
it also blocks network connections from the page and worker.

Custom AI code is user-provided JavaScript and runs in a dedicated Web Worker
with a two-second timeout. The timeout is a responsiveness limit, not a
complete security boundary against malicious or resource-intensive code. Only
run custom AI code you trust.

## Local checks

Run the built-in rules regression tests with:

```sh
node --test tests/rules.test.mjs
```

Also open `index.html` in a current browser and check the console when changing
the UI, worker runner, or security policy.
