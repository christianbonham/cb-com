import { defineRailway, project, service } from "railway/iac";

// One service: bun build/start, probed at /health. `next start` listens on the
// PORT Railway provides. Verify `railway status` names this service before any
// `railway up`.
export default defineRailway(() => {
  const web = service("cb-com", {
    build: "bun run build",
    start: "bun run start",
    healthcheck: "/health",
  });

  return project("cb-com", {
    resources: [web],
  });
});
