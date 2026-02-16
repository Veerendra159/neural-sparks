import axios from "axios";

export const analyzeCode = async (code) => {
  try {
    const res = await axios.post(
      "http://127.0.0.1:8000/analyze",  // <-- backend URL
      { code },
      {
        headers: {
          "x-api-key": "coderefine_secure_key",  // match your backend FRONTEND_API_KEY
          "Content-Type": "application/json",
        },
      }
    );
    return res.data.analysis;  // this is the backend response
  } catch (err) {
    console.error("API Error:", err.response ? err.response.data : err);
    return { error: "Failed to get analysis" };
  }
};
