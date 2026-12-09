/* ENDPOINT DELLE RECENSIONI */
export const COMMENTS_URL =
  "https://striveschool-api.herokuapp.com/api/comments/";

/* TOKEN LETTO DAL FILE .env */
export const TOKEN = import.meta.env.VITE_API_TOKEN;

/* HEADER DI AUTORIZZAZIONE DA USARE IN OGNI CHIAMATA */
export const authHeaders = () => ({
  Authorization: `Bearer ${TOKEN}`,
});
