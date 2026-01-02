import axios from "axios";

const api = axios.create({
  baseURL: "https://api.cricapi.com/v1",
  timeout: 10000,
});

const API_KEY = import.meta.env.VITE_CRIC_API_KEY;
if (!import.meta.env.VITE_CRIC_API_KEY) {
  console.warn("CricAPI key missing");
}


/* =========================
   SAFE REQUEST WRAPPER
   ========================= */
async function safeGet(endpoint) {
  try {
    const res = await api.get(endpoint, {
      params: { apikey: API_KEY },
    });

    return {
      data: res.data?.data ?? [],
      error: null,
    };
  } catch (err) {
    console.error("[cricApi error]", err.message);
    return {
      data: [],
      error: "API_ERROR",
    };
  }
}

/* =========================
   EXPORTS
   ========================= */

export const getLiveMatches = () =>
  safeGet("/currentMatches");

export const getUpcomingMatches = () =>
  safeGet("/matches");

export const getMatchDetails = (matchId) =>
  matchId
    ? safeGet(`/match_info?matchId=${matchId}`)
    : { data: [], error: null };
