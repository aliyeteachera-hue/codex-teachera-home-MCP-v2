---
name: figma-implement-teachera
description: Implement the TEACHERA Figma design into production-ready code with high visual fidelity using Figma MCP context, screenshots, variables, and assets. Use when a task includes the TEACHERA Figma file, node id 5:2, or requests to translate that design into code.
---

# Figma Implement TEACHERA

Use this workflow to implement the TEACHERA design from:
`https://www.figma.com/design/cgCeApcEKA1o3MTzqOvS8r/TEACHERA?node-id=5-2&m=dev`

## 1. Fetch design context first

1. Parse the URL:
   - `fileKey`: `cgCeApcEKA1o3MTzqOvS8r`
   - `nodeId`: `5:2`
2. Call `mcp__figma__get_design_context` for that node.
3. If output is partial or metadata-only, call `mcp__figma__get_design_context` again with `forceCode=true`.

## 2. Capture visual truth

1. Call `mcp__figma__get_screenshot` for the same node.
2. Use screenshot as the visual source of truth for spacing, alignment, and hierarchy.
3. Call `mcp__figma__get_variable_defs` to map colors, typography, and spacing to code tokens.

## 3. Build with project conventions

1. Detect stack from the repository (React/Vue/plain HTML-CSS/other).
2. Reuse existing design system components where names and behavior match.
3. Translate Figma auto-layout into idiomatic layout primitives:
   - Flex/stack for one-dimensional layout
   - Grid only when two-dimensional structure is clear
4. Keep semantics and accessibility:
   - Correct heading order
   - Label-input association
   - Keyboard focusability and visible focus states
   - Alt text for meaningful images

## 4. Fidelity guardrails

1. Match:
   - Layout structure
   - Typography scale and weight
   - Colors and border radii
   - Spacing rhythm
2. Avoid:
   - Unapproved visual restyling
   - Introducing new component patterns without need
3. Prefer design tokens/CSS variables instead of hard-coded magic values when feasible.

## 5. Assets and implementation details

1. Use asset URLs returned by `get_design_context` for icons/images.
2. Store assets in project-appropriate directories when needed.
3. Preserve responsive behavior inferred from constraints and auto-layout.

## 6. Verify before finalizing

1. Run project checks (lint/typecheck/tests/build) if available.
2. Compare rendered UI against screenshot and correct visible deltas.
3. Report:
   - Files changed
   - Major mapping decisions
   - Known intentional deviations (if any)

## Output expectations

When using this skill, return:
1. Implemented code changes in the target project.
2. A concise file-by-file change summary.
3. Any remaining gaps that require user confirmation.
