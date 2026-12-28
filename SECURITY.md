# Security

## Reporting a vulnerability

Please report security issues privately to the repository maintainer. If
GitHub's private vulnerability reporting is enabled for this repository, you
can use that channel. Do not include passwords, access tokens, or other
secrets in a public issue.

## Security model

This is a static browser game. It does not have a server, account system, or
game-data service. The Content Security Policy in `index.html` restricts the
page to its own scripts and data images, disallows workers, and blocks network
connections from the page.

## Local checks

Run the built-in rules regression tests with:

```sh
node --test tests/rules.test.mjs
```

Also open `index.html` in a current browser and check the console when changing
the UI, worker runner, or security policy.
