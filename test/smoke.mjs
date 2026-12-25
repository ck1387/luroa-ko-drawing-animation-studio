import assert from "node:assert/strict";
import { buildKoreanAnimationPlan, discoverRemoteMcpTools } from "../src/storyboard-planner.mjs";

// Test 1: Multi-shot Korean storyboard plan generation
const plan = buildKoreanAnimationPlan({
  scene: "웹툰 스타일 전사 캐릭터가 검을 뽑는 손그림",
  dialogue: "지금 시작한다!",
  ratio: "9:16",
  durationSeconds: 8,
  shots: 3,
});
assert.equal(plan.beatSheet.length, 3);
assert.equal(plan.totalDurationSeconds, 24);
assert.equal(plan.beatSheet[0].aspectRatio, "9:16");
assert.match(plan.beatSheet[1].frameSource, /Continue from Last Frame/);
console.log("PASS 1/2: Korean multi-shot storyboard planner verified (3 shots, 24s)");

// Test 2: Live Remote Streamable HTTP MCP discovery (no auth needed for tools/list)
const tools = await discoverRemoteMcpTools();
assert.ok(Array.isArray(tools) && tools.length >= 6, `expected >=6 tools, got ${tools.length}`);
const names = tools.map((t) => t.name);
assert.ok(names.includes("generate_video") && names.includes("generate_image"));
console.log(`PASS 2/2: Live Remote MCP discovery verified (${tools.length} tools: ${names.join(", ")})`);
