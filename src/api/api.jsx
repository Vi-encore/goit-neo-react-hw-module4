import axios from "axios";

const API_KEY = "kX8XlJZHAN7364hRzpCYWofE_Ep0aaoF5Lmnne9ica8";
const BASE_URL = "https://api.unsplash.com";
axios.defaults.baseURL = BASE_URL;

export default async function fetchImg(query, page = 1) {
  const per_page = 12;
  const res = await axios.get("/search/photos", {
    params: {
      query,
      page,
      per_page,
      client_id: API_KEY,
    },
  });
  return res.data;
}
