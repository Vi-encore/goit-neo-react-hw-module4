import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { BeatLoader } from "react-spinners";
import Modal from "react-modal";
import fetchImg from "../api/api";
import "./App.css";
import SearchBar from "./SearchBar/SearchBar";
import ImageGallery from "./ImageGallery/ImageGallery";
import ShowMoreBtn from "./LoadMoreBtn/LoadMoreBtn";
import ErrorMessage from "./ErrorMessage/ErrorMessage";
import ImageModal from "./ImageModal/ImageModal";

Modal.setAppElement("#root");

function App() {
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(null);
  const [query, setQuery] = useState("");
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [modalInfo, setModalInfo] = useState(null);

  async function handleSubmit(value) {
    setQuery(value);
    setPhotos([]);
    setPage(1);
  }

  function handleShowMore() {
    const nextPage = page + 1;
    setPage(nextPage);
  }

  function handleModalOpen(info) {
    setModalInfo(info);
    setIsOpen(true);
  }

  function handleModalClose() {
    setModalInfo(null);
    setIsOpen(false);
  }

  useEffect(() => {
    if (query === "") return;

    async function getData() {
      try {
        setError(null);
        setIsLoading(true);

        const data = await fetchImg(query, page);
        if (!data.total) {
          toast.error("No images were found!", { duration: 2000 });
          throw new Error("No images were found!");
        }
        setPhotos((photos) => [...photos, ...data.results]);
        setTotalPages(data.total_pages);
      } catch (error) {
        setError(error.message || "Щось пішло не так");
        console.error("Помилка запиту:", error.message);
      } finally {
        setIsLoading(false);
      }
    }

    getData();
  }, [query, page]);

  useEffect(() => {
    if (page > 1 && !isLoading && photos.length > 0) {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [photos, isLoading, page]);

  return (
    <>
      <Toaster />
      <SearchBar onSubmit={handleSubmit} />
      {photos.length > 0 && !error ? (
        <ImageGallery photos={photos} onOpenModal={handleModalOpen} />
      ) : (
        <ErrorMessage error={error} />
      )}
      <BeatLoader
        color="#28347e"
        cssOverride={{ marginBottom: "20px" }}
        size="30px"
        loading={isLoading}
      />

      {photos.length > 0 && page < totalPages && !isLoading && !error && (
        <ShowMoreBtn onShowMore={handleShowMore} />
      )}
      <ImageModal info={modalInfo} isOpen={isOpen} onClose={handleModalClose} /> 
    </>
  );
}

export default App;
