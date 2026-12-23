# 031 — Cloudflare only

**Status:** done in the repository. Ana still has to unpublish the old copy.

## Problem

Two copies of the site were published: production on Cloudflare, and another on
GitHub Pages that also exposed files meant to stay out. The analytics snippet
waited for a token that is not needed, because Cloudflare adds its own script.

## Scope

- Remove the GitHub Pages workflow. The tests keep running on pull requests and
  on `main`.
- Remove the analytics token, snippet and their tests. The footer notice stays on.
- The coverage badge is static: the gate fails below 100%, so it cannot be wrong
  while the tests pass.

## Out of scope

`prot-spam-sim`, a different repository with its own GitHub Pages site.

## Risks

Links to `ana-izaguirre.github.io` stop working once it is unpublished. Removing
the workflow does not take the last copy down.

## Acceptance

One production, no request to another domain from our code, coverage still 100%.
