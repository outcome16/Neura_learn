import axios from "axios";

const API = axios.create({ baseURL: "http://127.0.0.1:8000/api" });

export const useRAG = () => ({
  askQuestion: async (data) => (await API.post("/chat/", data)).data,
  uploadFile: async (formData) => (await API.post("/upload/", formData)).data,
  generateQuiz: async (data) => (await API.post("/quiz/generate", data)).data,
  evaluateQuiz: async (data) => (await API.post("/quiz/evaluate", data)).data,
  attentionScore: async (image_base64) => (await API.post("/attention/score", { image_base64 })).data,
});
