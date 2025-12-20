import { useState } from "react";
import { IoIosSearch } from "react-icons/io";
import PropTypes from "prop-types";
import toast from "react-hot-toast";
import css from "./SearchBar.module.css";

export default function SearchBar({ onSubmit }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const inputValue = e.target[0].value;
    if (inputValue === "") {
      toast.error("Please, enter a search query", {
        duration: 2000,
      });
    } else {
      onSubmit(inputValue.trim());
    }
  }

  return (
    <header className={css.header}>
      <form onSubmit={(e) => handleSubmit(e)} className={css.form}>
        <input
          className={css.input}
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          name="search"
          id="search"
        />
        <button type="submit" className={css["submit-btn"]}>
          <IoIosSearch />
        </button>
      </form>
    </header>
  );
}

SearchBar.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};
