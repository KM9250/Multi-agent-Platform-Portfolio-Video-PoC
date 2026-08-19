# Phase R-0 design specification

## Visual concept

A clean, technical explainer on a neutral near-black field. Blue identifies the public conversation path; restrained violet identifies private execution. There are no external assets, decorative particles, simulated product screens, or implied live data.

## Typography

Use a deterministic system sans-serif stack with large, high-contrast headings. Display copy is at least 52 px, body labels are generally 20–32 px, and secondary copy remains readable at 18–24 px. Weight and color establish hierarchy rather than multiple font families.

## Spacing policy

Use the shared 8/16/28/48/80 px spacing scale. Scenes retain a 72 px vertical and 112 px horizontal safe area. Prefer open space around a single flow over adding more cards.

## Card style

Cards use one dark surface, a two-pixel border, an 18 px radius, and minimal activation rings. Persona and public nodes use blue; task workers use violet. Shadows and gradients are intentionally absent.

## Boundary representation

Private execution always appears inside a labeled, violet dashed boundary. Private workers never appear alongside the set of Room participants. Return arrows terminate at the Persona Agent, never at Public Reply.

## Animation principles

All motion derives from Remotion frames through `useCurrentFrame`, `interpolate`, or `spring`. Motion is limited to fade, slide, scale, line progression, node activation, and badge appearance. No CSS transitions, wall-clock timers, or randomness are allowed.

## Reusable component policy

Use `NodeCard`, `FlowArrow`, `BoundaryPanel`, `SceneTitle`, and `StatusBadge` across scenes. Put cross-video color, spacing, radius, and type values in `src/design/tokens.ts`. Keep each scene independently editable and keep composition timing in the composition module.
