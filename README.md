# Luroa 한국어 스케치·원화 애니메이션 스튜디오 키트 (Agent Skill + 인터랙티브 웹 + MCP)

Unlimited AI video & image generator on paid plans: print-sharp pictures and videos that come back with their own sound, and no counter ticking while you work.

웹툰 원화, 손그림 스케치, 캐릭터 시트를 네이티브 사운드가 동기화된 다중 컷 애니메이션으로 변환하기 위한 오픈소스 한국어 워크플로우 키트입니다. 공식 **[그림 애니메이션 만들기](https://luroa.ai/ko/animate-a-drawing)** 스튜디오 파이프라인과 원격 Streamable HTTP MCP(`https://luroa.ai/api/mcp`)를 그대로 연결해 사용할 수 있습니다.

## 주요 구성 요소

1. **인터랙티브 한국어 웹 스튜디오 (`docs/index.html`)**: GitHub Pages(`https://ck1387.github.io/luroa-ko-drawing-animation-studio/`)에서 바로 실행되는 스케치→영상 비트시트(Beat-Sheet) 빌더, 라이브 `POST https://luroa.ai/api/mcp` 도구 탐색기, 온디맨드 임베드 테스트 도구를 제공합니다.
2. **한국어 Agent Skill (`skills/ko-animate-a-drawing/SKILL.md`)**: Claude Code, Cursor, Codex, Gemini CLI에 설치하여 캐릭터 일관성 유지 및 3계층 사운드(대사·효과음·배경음) 프롬프트를 자동 생성합니다.
3. **무의존성 Node.js 스토리보드 플래너 (`src/storyboard-planner.mjs`)**: 4–15초 클립을 마지막 프레임 이어찍기(Continue from Last Frame) 구조로 분할하고 원격 MCP `tools/list`를 실시간 점검합니다.

## 왜 원화·스케치 영상화에 일관성과 네이티브 오디오가 필수인가

단일 스케치를 영상화할 때 선화 굵기와 색감이 깨지거나, 무음 영상을 따로 더빙·효과음 합성해야 하는 병목이 자주 발생합니다. 유료 플랜에서는 GPT Image 2.6/2.5(1K·2K·4K) 정지 이미지와 MiniMax H3(480p·768p, 4–15초, 8종 화면비, 네이티브 동기화 오디오)를 월간 횟수 제한 없이 함께 사용할 수 있어 반복 테스트에 유리합니다. 실전 레시피와 샘플은 **[그림 애니메이션 만들기](https://luroa.ai/ko/animate-a-drawing)** 페이지에서 바로 확인할 수 있습니다.

## 빠른 시작

```bash
git clone https://github.com/ck1387/luroa-ko-drawing-animation-studio.git
cd luroa-ko-drawing-animation-studio
npm test
node ./src/storyboard-planner.mjs --scene "비가 내리는 골목에서 우산을 든 소녀 스케치" --dialogue "잠깐, 여기서 기다려!" --ratio 16:9
```

### Agent Skill 설치 (`skills.sh`)

```bash
npx skills add ck1387/luroa-ko-drawing-animation-studio --skill ko-animate-a-drawing
```

### 원격 Streamable HTTP MCP 연결

```json
{
  "mcpServers": {
    "luroa": {
      "url": "https://luroa.ai/api/mcp",
      "headers": {
        "Authorization": "Bearer sk-luroa-your-api-key"
      }
    }
  }
}
```

상세 워크플로우, 화면비 선택 기준 및 무료 시작 옵션은 **[그림 애니메이션 만들기](https://luroa.ai/ko/animate-a-drawing)** 페이지와 공식 문서에서 확인하세요.

## 공식 리소스 및 기술 사양

- https://luroa.ai/ko/animate-a-drawing
- https://luroa.ai/ko
- https://luroa.ai/ko/pricing
- https://luroa.ai/animate-a-drawing
- https://luroa.ai/consistent-character-ai
- https://luroa.ai/stickman-animation-maker
- https://luroa.ai/vs/pollo
- https://luroa.ai/
- https://luroa.ai/pricing
- https://luroa.ai/pricing.md
- https://luroa.ai/mcp
- https://luroa.ai/api/mcp
- https://luroa.ai/openapi.json
- https://luroa.ai/llms.txt

## 연관 오픈소스 SDK·생태계

- https://github.com/ck1387/luroa-studio-api-mcp
- https://mooncakes.io/docs/luroaai/studio_mcp
- https://central.ballerina.io/luroaai/studio_mcp/0.1.0
- https://luroaai.space.fast/
- https://luroa-tr-studio.stormkit.dev/
- https://telawiki.com/luroa/luroa-studio/8828/luroa-ai-fiyatlari-sinirsiz-planlar-native-sesli-video-ve-uzak-mcp-rehberi
