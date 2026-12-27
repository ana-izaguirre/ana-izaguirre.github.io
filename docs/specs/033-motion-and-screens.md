# 033 — Transitions and screens

**Status:** done.

## Problem

Menu, summary, assistant and jobs appeared with a short animation and vanished at
once. The theme changed colour by parts. In an audit of 23 screen sizes, fireflies
crossed the text on phones held sideways, and the title broke into three lines on
small tablets.

## Scope

- Dialogs, jobs and the back-to-top button open and close with the same motion, in
  CSS only. A browser without support shows them at once.
- The theme fades the whole page with a view transition.
- Nothing moves with `prefers-reduced-motion`.
- The two layout defects.

## Acceptance

Tests see steps in between when opening and closing, and none with reduced motion.
No firefly over the text at 667×375. The title takes two lines from 701 to 896 px.
