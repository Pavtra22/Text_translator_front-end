import axios from 'axios';

const API_URL = 'https://text-translator2.p.rapidapi.com/translate';
const API_KEY = 'fc2b3430bdmshfabeebeb2b0dd34p1fd8b5jsn3779fcabbfd9'; // REPLACE THIS with your actual key
const API_HOST = 'text-translator2.p.rapidapi.com';

export const translateText = async (text, targetLanguage) => {
  const options = {
    method: 'POST',
    url: API_URL,
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      'X-RapidAPI-Key': API_KEY,
      'X-RapidAPI-Host': API_HOST
    },
    data: {
      source_language: 'en', // Input is fixed to English per your request
      target_language: targetLanguage,
      text: text
    }
  };

  try {
    const response = await axios.request(options);
    // Depending on the specific API, the structure might vary. 
    // This works for 'Text Translator' by dickyagustin
    return response.data.data.translatedText;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};