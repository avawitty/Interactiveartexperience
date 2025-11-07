import axios from 'axios';

const REPLICATE_API_TOKEN = import.meta.env.VITE_REPLICATE_API_TOKEN;
const ELEVENLABS_API_KEY = import.meta.env.VITE_ELEVENLABS_API_KEY;

const stylePrompts: Record<string, string> = {
  'Iridescent': 'white glass, iridescent, soft bloom, translucent panels, opal light, ethereal',
  'VHS Noir': 'black glass, scanlines, cyan and magenta leaks, retro film noir, gritty',
  'Anime Diner': 'neon interior, cozy steam, cel shading, retro anime, vibrant',
  'Impressionist': 'brush strokes, warm dusk light, soft bokeh, impressionist painting',
  'Space Western': 'dust storm, long shadow, chrome accents, western frontier, cosmic',
};

export async function generateImage(thought: string, style: string): Promise<string> {
  const styleGuide = stylePrompts[style] || stylePrompts['Iridescent'];
  const prompt = `A portrait reflecting "${thought}" in a ${styleGuide} environment, dreamy lens, shallow depth, soft bloom, iridescent highlights, high-res, 35mm film`;

  try {
    const predictionResponse = await axios.post(
      'https://api.replicate.com/v1/predictions',
      {
        version: 'a1e90c003fc4f5f6e89b4aff14395a8f55624a15cf1a646c3b9eac7a1d8cfe84',
        input: {
          prompt,
          height: 768,
          width: 1024,
          num_inference_steps: 20,
        },
      },
      {
        headers: {
          Authorization: `Token ${REPLICATE_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const predictionId = predictionResponse.data.id;
    let prediction = predictionResponse.data;
    let attempts = 0;
    const maxAttempts = 120;

    while (
      prediction.status !== 'succeeded' &&
      prediction.status !== 'failed' &&
      attempts < maxAttempts
    ) {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      attempts++;

      const checkResponse = await axios.get(
        `https://api.replicate.com/v1/predictions/${predictionId}`,
        {
          headers: {
            Authorization: `Token ${REPLICATE_API_TOKEN}`,
          },
        }
      );

      prediction = checkResponse.data;
    }

    if (prediction.status === 'failed') {
      throw new Error('Image generation failed');
    }

    const imageUrl = Array.isArray(prediction.output)
      ? prediction.output[0]
      : prediction.output;

    return imageUrl;
  } catch (error) {
    console.error('Error generating image:', error);
    throw error;
  }
}

export async function generateVoice(thought: string): Promise<string> {
  try {
    const response = await axios.post(
      'https://api.elevenlabs.io/v1/text-to-speech/21m00Tcm4TlvDq8ikWAM',
      {
        text: thought,
        model_id: 'eleven_monolingual_v1',
      },
      {
        headers: {
          'xi-api-key': ELEVENLABS_API_KEY,
          'Content-Type': 'application/json',
        },
        responseType: 'arraybuffer',
      }
    );

    const audioBlob = new Blob([response.data], { type: 'audio/mpeg' });
    const audioUrl = URL.createObjectURL(audioBlob);
    return audioUrl;
  } catch (error) {
    console.error('Error generating voice:', error);
    throw error;
  }
}

export async function generateLoop(
  thought: string,
  style: string,
  onProgress?: (message: string) => void
) {
  try {
    onProgress?.('Generating image...');
    const imageUrl = await generateImage(thought, style);

    onProgress?.('Generating voice...');
    const audioUrl = await generateVoice(thought);

    return {
      imageUrl,
      audioUrl,
      thought,
      style,
      createdAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Error generating loop:', error);
    throw error;
  }
}
