# Design toolkit evaluation

Use this as a decision method. Check current documentation, license, framework compatibility and maintenance before adding a library. Public design references are for study, not copying.

## Baseline

- Use the project's existing web or SwiftUI stack. Port a component by hand when its registry output targets a different React or Tailwind major version.
- Prefer accessible primitives before decorative components.
- Keep one motion system, one palette and one spacing scale per product.
- Check paid-license restrictions before bringing source into an open-source repo.

## Candidates

| Tool | Good use | Gate before adoption |
|---|---|---|
| Anthropic `frontend-design` skill | Prompting away from default layouts | Read its current instructions |
| `impeccable` | Audit, critique, polish, type and motion | Check its version and license |
| Emil Kowalski's design skills | Motion and interaction craft | Select only the skills relevant to the platform |
| shadcn/ui and Radix | Accessible web primitives | Check framework compatibility and keyboard behavior |
| Motion | Web animation | Respect reduced motion and avoid a second animation library without a reason |
| SwiftUI native APIs | iOS layout, motion and materials | Test on the oldest supported OS |
| WebGPU shader libraries | A single hero effect | Provide a static fallback and test browser support |
| Datawrapper or chart primitives | Static data charts | Verify source rights, axes and accessible summary |
| MapLibre and Protomaps | Maps | Verify tile and data licenses and provide attribution |

## Adoption test

1. Name the product need and the smallest component that solves it.
2. Read the license, package peer dependencies and current docs.
3. Test keyboard, focus, touch, reduced motion, loading and error states.
4. Check bundle size and rendering on an older phone.
5. Compare the component with a simpler native implementation.
6. Add it only when its value survives those checks. Record the decision in the product's design file.

## Avoid

- Paid component source whose license bars redistribution in your repo.
- Effects used as a whole-page default rather than one meaningful surface.
- A library upgrade done only to use one decorative component.
- Vendor screenshots or logos copied into your product.

## Follow-up

Revisit a library decision when the product needs several components from it, when maintenance changes or when its license changes. Keep external version and price claims out of this skill; check them at decision time.
