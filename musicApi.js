import axios from "axios";

export const fetchEnglishSongs = async () => {
  const response = await axios.get(
    "https://itunes.apple.com/search",
    {
      params: {
        term: "english",
        media: "music",
        limit: 20
      }
    }
  );
  return response.data.results;
};
