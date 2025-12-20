import { useState } from "react";
import { Toaster } from "react-hot-toast";
import "./App.css";
import SearchBar from "./SearchBar/SearchBar";

function App() {
  const [page, setPage] = useState(1);

  function handleSubmit(value) {
    console.log(value);
  }

  return (
    <>
      <Toaster />
      <SearchBar onSubmit={handleSubmit} />
    </>
  );
}

export default App;
