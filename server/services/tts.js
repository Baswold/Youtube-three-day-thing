const HttpError = require('../utils/httpError');
const config = require('../config');
const { openai } = require('../clients');
const withTimeout = require('../utils/withTimeout');

async function synthesizeSpeech(text, { voiceModel, voice }) {
  if (!openai) {
    throw new HttpError(500, 'Speech synthesis unavailable: OpenAI client not configured');
  }

  const model = voiceModel || config.voices.claude.model;
  const selectedVoice = voice || config.voices.claude.voice;

  try {
    const speech = await withTimeout(
      (controller) =>
        openai.audio.speech.create({
          model,
          voice: selectedVoice,
          input: text,
          format: 'wav',
          signal: controller.signal,
        }),
      {
        timeoutMs: config.timeouts.ttsMs,
        timeoutMessage: 'Text-to-speech request timed out',
        metadata: { vendor: 'openai', operation: 'tts.synthesize' },
      }
    );

    const audioBuffer = Buffer.from(await speech.arrayBuffer());
    return audioBuffer;
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }

    const details = {
      vendor: 'openai',
      operation: 'tts.synthesize',
      reason: error?.message,
    };

    if (error?.code) {
      details.code = error.code;
    }

    if (error?.response?.status) {
      details.vendorStatus = error.response.status;
    }

    throw new HttpError(502, 'Speech synthesis failed', details);
  }
}

module.exports = {
  synthesizeSpeech,
};
