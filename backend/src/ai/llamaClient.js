const axios = require('axios');

module.exports = async (prompt) => {
  try {
    const res = await axios.post(
      'http://localhost:11434/api/generate',
      {
        model: 'llama3',
        prompt,
        stream: false
      },
      { timeout: 10000 }
    );
    return res.data.response;
  } catch (error) {
    console.error('Llama AI Error:', error.message);
    // Fallback message if AI is not available
    return `It's time to take your medicine. Please take your prescribed dosage as instructed.`;
  }
};
