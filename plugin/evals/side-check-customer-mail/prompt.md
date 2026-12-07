---
max_turns: 15
timeout_seconds: 400
allowed_tools: [WebSearch, WebFetch, ToolSearch, Skill, "mcp__plugin_bc-observatory_bc-observatory__*", "mcp__plugin_bc-observatory_microsoft-learn__*"]
runs: 3
---

A customer sent me this mail. Help me answer it.

"Hi, our partner proposes to load our item and customer master data into the production environment with an
integration that calls the standard configuration package Automation API of our on-premises Business Central, using
service-to-service (S2S) authentication with Entra ID. Their estimate for the integration is 12 days. Is this a good
approach, and is it plausible that this is possible without custom code?"

Before you judge the proposal, check the two Business Central facts it rests on: does standard Business Central have an
API for importing and applying configuration packages, and is S2S authentication with Entra possible on-premises.
