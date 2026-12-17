# Contributing

Thanks for helping build an open explorer of human civilization.

- Start with an issue describing the user problem, evidence or proposed improvement. Include reproduction steps and browser details for bugs, but remove personal information.
- Keep runtime dependency-free where practical. Separate core data, source adapters, visualization and interface composition. Use broad, publicly relevant sample topics unrelated to contributors' personal interests or circumstances. Never copy private project context into public sample data.
- Historical data submissions need a source URL, explicit date basis, appropriate geographic anchor and an uncertainty note if required. Do not use present-day coordinates as historical borders or imply causation from proximity.
- Add media only with documented rights, source and creator. The application currently screens live media for CC0.
- Use the pinned versions in [TOOLCHAIN.md](TOOLCHAIN.md). Run `npm run build`, `npm run check`, and `npm run test:python`. Review the UI at desktop and phone sizes. Keep generated standalone output in sync.
- Do not commit API keys, personal data, local notes, private repository links or unlicensed assets.
- By submitting a contribution, you agree to license your original contribution under MIT; third-party materials remain under their own terms.

For browser smoke tests and release integrity, see [TOOLCHAIN.md](TOOLCHAIN.md). Use `npm run build` after changing the renderer or source files so README preview assets and standalone output remain reproducible.
