const { toFile } = require('openai/uploads');
const HttpError = require('../utils/httpError');
const config = require('../config');
const { openai } = require('../clients');
const withTimeout = require('../utils/withTimeout');

async function transcribeAudio(buffer, filename, mimetype) {
  if (!openai) {
    throw new HttpError(500, 'Transcription unavailable: OpenAI client not configured');
  }

  try {
    const file = await toFile(buffer, filename, { type: mimetype || 'audio/webm' });

    const transcription = await withTimeout(
      (controller) =>
        openai.audio.transcriptions.create({
          file,
          model: config.models.transcription,
          signal: controller.signal,
        }),
      {
        timeoutMs: config.timeouts.transcriptionMs,
        timeoutMessage: 'Transcription request timed out',
        metadata: { vendor: 'openai', operation: 'transcription' },
      }
    );

    const text = transcription.text?.trim();
    if (!text) {
      throw new HttpError(422, 'Failed to transcribe audio', {
        vendor: 'openai',
        operation: 'transcription',
      });
    }
    return text;
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }

    const details = {
      vendor: 'openai',
      operation: 'transcription',
      reason: error?.message,
    };

    if (error?.code) {
      details.code = error.code;
    }

    if (error?.response?.status) {
      details.vendorStatus = error.response.status;
    }

    throw new HttpError(502, 'Transcription failed', details);
  }
}

module.exports = {
  transcribeAudio,
};
