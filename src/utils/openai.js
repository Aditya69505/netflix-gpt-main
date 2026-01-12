import OpenAI from "openai/index.mjs";


const openai = process.env.REACT_APP_OPENAI_KEY ? new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_KEY,
  dangerouslyAllowBrowser: true,
}) : null;

export default openai;
