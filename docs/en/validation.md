# Validation and interview walkthrough

[Português](../pt-br/validation.md) · [English](../../README.en.md)

## Project evidence

| Scenario | Available evidence |
| --- | --- |
| System reduced motion | A browser test checks that content stays visible without relying on its entrance effect and that the relevant animation is disabled. |
| Contrast and text size | A test exercises selection, announced state, and persistence after reload. |
| Touch target size | A test records a 44 px minimum for the targets it exercises. |
| Automated scan and reflow | The project documentation describes axe-core scans and checks at 320 px and with enlarged text. |

**Provenance.** I reviewed the project README, deployment guide, and Playwright scenarios for the November 20, 2026 snapshot. Product checks are historical records. Assessing the WCAG 2.2 AA target requires broader evaluation, including manual checks with assistive technologies.

## Package demo

Open [the example](../../example/index.html). Navigate with the keyboard, enlarge text, change contrast, pause motion, and reload. With JavaScript blocked, verify that content and internal links remain available. The example uses optional browser storage and three static files, with zero external dependencies.

## In an interview

1. Show the reading path with JavaScript disabled.
2. Explain how an island can change presentation without owning navigation.
3. Describe what the automated check confirms and what you would verify with a screen reader and magnification.
