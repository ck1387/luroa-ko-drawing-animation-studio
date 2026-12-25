#!/usr/bin/env node
/**
 * Zero-dependency Korean Drawing-to-Animation Storyboard Planner & Remote MCP Discovery CLI.
 * Official Korean workflow: https://luroa.ai/ko/animate-a-drawing
 * Remote Streamable HTTP MCP: https://luroa.ai/api/mcp
 */

export const MCP_ENDPOINT = "https://luroa.ai/api/mcp";
export const VALID_RATIOS = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9", "3:2", "2:3"];

export function buildKoreanAnimationPlan({
  scene = "연필 스케치로 그린 소녀 캐릭터가 창밖을 바라보는 장면",
  style = "손그림 연필 선화와 부드러운 수채 채색 유지",
  dialogue = "오늘 바람이 참 시원하네.",
  sfx = "창문 커튼 스치는 소리, 멀리서 들리는 새소리",
  ratio = "16:9",
  durationSeconds = 6,
  shots = 2,
} = {}) {
  const safeRatio = VALID_RATIOS.includes(ratio) ? ratio : "16:9";
  const clampedDuration = Math.min(15, Math.max(4, Number(durationSeconds) || 6));
  const totalShots = Math.min(6, Math.max(1, Number(shots) || 2));

  const beatSheet = [];
  for (let i = 1; i <= totalShots; i++) {
    const continuation =
      i === 1
        ? "업로드한 원화 스케치를 1번 프레임으로 고정하여 시작"
        : `이전 샷(#${i - 1})의 마지막 프레임에서 자연스럽게 이어찍기(Continue from Last Frame)`;
    const prompt = [
      `[샷 ${i}/${totalShots} | ${safeRatio} | ${clampedDuration}s]`,
      `${style}.`,
      `${scene}.`,
      i === 1 ? `대사: "${dialogue}"` : "캐릭터가 미소 지으며 시선을 천천히 이동한다.",
      `네이티브 오디오: ${sfx}.`,
    ].join(" ");

    beatSheet.push({
      shot: i,
      aspectRatio: safeRatio,
      durationSeconds: clampedDuration,
      frameSource: continuation,
      engine: "minimax-h3",
      nativeAudio: true,
      prompt,
    });
  }

  return {
    workflowUrl: "https://luroa.ai/ko/animate-a-drawing",
    mcpEndpoint: MCP_ENDPOINT,
    openApiSpec: "https://luroa.ai/openapi.json",
    totalDurationSeconds: clampedDuration * totalShots,
    beatSheet,
  };
}

export async function discoverRemoteMcpTools(endpoint = MCP_ENDPOINT) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
  });
  if (!res.ok) throw new Error(`MCP HTTP ${res.status}`);
  const text = await res.text();
  const jsonLine = text.trim().startsWith("data:")
    ? text.split("\n").find((l) => l.startsWith("data:"))?.slice(5).trim()
    : text;
  const parsed = JSON.parse(jsonLine);
  return parsed?.result?.tools || [];
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const getArg = (flag, fallback) => {
    const idx = args.indexOf(flag);
    return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
  };
  if (args.includes("--discover")) {
    const tools = await discoverRemoteMcpTools();
    console.log(JSON.stringify({ endpoint: MCP_ENDPOINT, count: tools.length, tools: tools.map((t) => t.name) }, null, 2));
  } else {
    const plan = buildKoreanAnimationPlan({
      scene: getArg("--scene", undefined),
      dialogue: getArg("--dialogue", undefined),
      ratio: getArg("--ratio", "16:9"),
      durationSeconds: Number(getArg("--duration", "6")),
      shots: Number(getArg("--shots", "2")),
    });
    console.log(JSON.stringify(plan, null, 2));
  }
}
