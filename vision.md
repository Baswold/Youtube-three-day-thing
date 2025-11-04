# Vision: Three-Way AI Director

Three-Way AI Director should feel like a control room companion for fast-moving creator studios. It blends a human host (Basil), an incisive Claude analyst, and a charismatic guest persona into one coordinated broadcast workflow. The product’s long-term vision is to let a small team spin up a polished, multi-perspective show in minutes—complete with separated audio stems, fact-checked talking points, and tooling to clip, publish, and iterate episodes without friction.

## Experience principles

1. **Host in command.** Basil should always feel in control. The interface highlights who is speaking, offers one-click reruns of prior takes, and gives Basil the power to mute, rewind, or redirect either AI participant.
2. **Conversational clarity.** Every reply must be attributable and audible. Distinct voices, tight latency, and annotated transcripts guarantee that viewers and editors can follow the debate without confusion.
3. **Truth-seeking by design.** Claude’s primary job is to surface evidence, double-check claims, and reference sources inline. The guest AI defends its thesis passionately, but never fabricates citations—when data is missing, it flags the gap.
4. **Rapid experimentation.** Personas, prompts, and audio styles are hot-swappable. Producers can mix new voices, upload sample facts, or swap the debate topic moments before going live.
5. **Production-ready outputs.** Every session ends with clean WAV stems, transcript exports, and highlight candidates so that editors can quickly assemble shorts, long-form cuts, or podcast drafts.

## Core capabilities roadmap

### Near term
- Ship hardened backend primitives: deterministic transcripts, resilient vendor integrations, and per-service health reporting so the UI can disable unhealthy personas without taking the whole flow down.
- Provide mock AI adapters that unblock local prototyping when Anthropic or OpenAI credentials are unavailable.
- Expand automated test suites to cover the full `/api/claude` and `/api/guest` flows with contract-level assertions.

### Mid term
- Layer a richer operator console on top of the existing public UI: hands-free controls, persona health badges, timeline scrubbing, and instant playback of prior responses.
- Introduce opinionated presets for show formats (debates, product teardowns, brainstorm jams) along with recommended voice/prompt pairings.
- Add analytics for hosts—talk time balance, sentiment drift, and research gaps—to inform future episodes.

### Long term
- Enable multi-track livestream output with OBS/WebRTC integrations so the director can route each persona to separate scenes.
- Support collaborative editing workflows: shared transcripts with inline notes, auto-generated show summaries, and export to common DAWs.
- Offer a plug-in marketplace where creators share persona packs, prompt bundles, and voice skins tailored to different genres.

## Success metrics

- **Latency:** 95% of Claude and guest responses return (including TTS synthesis) in under 8 seconds.
- **Session quality:** <2% of turns require manual retries due to vendor errors or empty responses.
- **Adoption:** At least five creator teams use the tool weekly for planning or recording sessions.
- **Retention:** 80% of pilot teams continue using the tool after the first month thanks to streamlined editing outputs.

## Immediate next steps

1. Finalise the backend hardening work (timeouts, input validation, health reporting) and ship it to staging.
2. Implement integration tests around the multipart audio workflow, backed by mocked Anthropic/OpenAI adapters.
3. Prototype the persona health UI affordances so Basil can see at a glance whether Claude, Guest, or TTS is degraded.
4. Draft documentation for configuring mock providers, persona presets, and workflow automation hooks to keep new contributors aligned with this vision.
