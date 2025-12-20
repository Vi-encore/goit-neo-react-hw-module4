import { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import fetchImg from "../api/api";
import "./App.css";
import SearchBar from "./SearchBar/SearchBar";
import ImageGallery from "./ImageGallery/ImageGallery";

function App() {
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(null);
  const [query, setQuery] = useState("");
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState(null);


  async function handleSubmit(value) {
    setQuery(value);
    setPhotos([]);
    setPage(1);
  }

  useEffect(() => {
    if (query === "") return;

    async function getData() {
      try {
        setError(null); // Скидаємо попередню помилку перед новим запитом
        // setIsLoading(true); // Бажано додати індикатор завантаження

        const data = await fetchImg(query, page);

        setPhotos(data.results);
        setTotalPages(data.total_pages);
      } catch (error) {
        // Axios ловить помилки тут
        console.error("Помилка запиту:", error);
        setError(error.message || "Щось пішло не так");
      } finally {
        // setIsLoading(false);
      }
    }

    getData();
  }, [query, page]);

  return (
    <>
      <Toaster />
      <SearchBar onSubmit={handleSubmit} />
      <div>
        <ImageGallery photos={photos} />
      </div>
    </>
  );
}

export default App;
