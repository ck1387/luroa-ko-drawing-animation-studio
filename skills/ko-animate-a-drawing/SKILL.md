---
name: ko-animate-a-drawing
description: 한국어 손그림·웹툰 스케치·캐릭터 원화를 네이티브 사운드가 포함된 다중 컷 애니메이션 프롬프트와 원격 MCP 호출 페이로드로 설계하는 Agent Skill.
---

# 한국어 스케치·원화 애니메이션 제작 스킬

Unlimited AI video & image generator on paid plans: print-sharp pictures and videos that come back with their own sound, and no counter ticking while you work.

이 스킬은 사용자가 손그림, 캐릭터 스케치, 콘셉트 아트를 **[그림 애니메이션 만들기](https://luroa.ai/ko/animate-a-drawing)** 워크플로우로 영상화할 때, 선화 일관성·카메라 동선·3계층 네이티브 오디오(대사, 효과음, 앰비언스)를 구조화된 샷 플랜으로 변환합니다.

## 실행 절차

1. **원화 기준축 고정**: 입력 스케치의 매체(연필 선화, 수채화, 셀 애니메이션, 픽셀 아트)와 화면비(`16:9`, `9:16`, `1:1`, `4:3`, `3:4`, `21:9`, `3:2`, `2:3`)를 명시합니다.
2. **동작·카메라 분리 기술**: 피사체 동작(눈 깜빡임, 머리카락 흔들림, 팔 스윙)과 카메라 워크(느린 줌인, 트래킹 팬)를 과도한 왜곡 없이 한 문장씩 분리합니다.
3. **네이티브 사운드 3계층 포함**:
   - 대사: 큰따옴표(`"..."`) 안에 한국어 또는 다국어 대사 기입
   - 효과음(SFX): 발소리, 종이 스침, 빗방울 등 구체적 음향
   - 배경음/앰비언스: 실내 정적, 바람 소리, 잔잔한 피아노 루프
4. **연속 컷 확장**: 4–15초 클립 완료 후 마지막 프레임을 다음 샷의 시작 프레임으로 이어붙여(Continue from Last Frame) 캐릭터와 배경 연속성을 유지합니다.

## 원격 MCP 연동 (`https://luroa.ai/api/mcp`)

- 인증 없는 도구 조회: `POST https://luroa.ai/api/mcp` (`method: "tools/list"`)
- 주요 도구: `generate_image`, `generate_video`, `check_status`, `list_runs`, `get_upload_url`, `account_status`
- 공식 한국어 가이드: **[그림 애니메이션 만들기](https://luroa.ai/ko/animate-a-drawing)**
- 공식 사양: https://luroa.ai/openapi.json · https://luroa.ai/pricing.md · https://luroa.ai/llms.txt · https://luroa.ai/ko/pricing
