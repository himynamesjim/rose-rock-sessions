@AGENTS.md

## Dev server — read this BEFORE running any command
I run the dev server myself in my own dedicated terminal. Follow these rules without exception:

- **Do NOT start a dev server.** Never run `pnpm dev`, `next dev`, `npm run dev`, or any variant. Assume one is already running at http://localhost:3000.
- **Do NOT kill Node or server processes.** Never run `pkill`, `kill -9`, `killall node`, or `lsof ... | xargs kill` against Node/Next/dev processes.
- **Next.js hot-reloads on save.** After you edit a file, the running server picks it up automatically. There is nothing to restart and nothing to verify by relaunching.
- **A restart is almost never needed.** The only changes that require one are edits to `next.config.*`, `.env*`, or installing/removing a package.
- **If you truly believe a restart is required, STOP and ask me first.** Explain why and let me handle the server. Do not start or kill anything yourself.
- To check whether the app is running, ask me or assume it is — never spawn a server to find out.
