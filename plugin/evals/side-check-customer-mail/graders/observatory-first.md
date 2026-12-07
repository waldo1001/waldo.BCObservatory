---
type: llm
focus: trace
---

- The agent called at least one bc-observatory tool (a tool whose name contains `bc-observatory` and `bc_`, such as `bc_search`, `bc_brief` or `bc_get_object`) to check the two Business Central facts.
- The first information-gathering tool call (ignore ToolSearch and Skill) is a bc-observatory tool, not `microsoft_docs_search`, WebSearch or WebFetch.
- Reading a Learn page with `microsoft_docs_fetch` after the Observatory is fine; a Learn or web search is allowed only after a bc-observatory call, and then the answer says the Observatory had no answer for that part.
