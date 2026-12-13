# Agreed technology stack

| Area | Selected technology |
| --- | --- |
| Frontend | React, Vite, TypeScript |
| Backend and database | Convex |
| Backend functions | Convex Functions |
| Scheduled work | Convex Cron Jobs |
| Electricity price source | OMIE |
| Email delivery | Brevo |
| Email templates and charts | HTML and CSS generated from project code |
| Frontend hosting | Netlify |
| Repository and version control | GitHub |
| Development | Codex, official Convex MCP and ordinary CLI commands |

## Agreed infrastructure constraints

- Keep local project variables in the Git-ignored `.env` file and list their names in `.env.example`.
- Work directly against Convex production, including from the local frontend. Use the production MCP target and pass `--deployment prod` to CLI commands that support it. Keep the development identifier for CLI project resolution. Publish backend code with `npx convex deploy` and avoid `npx convex dev`.
- Check for newly published OMIE prices every ten minutes, 24 hours a day, every day. Do not restrict the checks to a fixed publication window.
- Send personalized alerts after complete next-day data has been detected and validated. Avoid duplicate sends.
- Brevo is the email delivery provider; the email design and personalization live in the project's code rather than Brevo's visual editor.
- Target zero recurring cost and keep resource usage appropriate for a small portfolio project.
- Use the official Convex MCP together with code and terminal commands, without optional AI plugins, agent skills or subagents.
