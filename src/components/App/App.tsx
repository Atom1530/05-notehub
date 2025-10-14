import { useState, useEffect } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query"; // ← добавили keepPreviousData
import { useDebouncedCallback } from "use-debounce";
import { Toaster, toast } from "react-hot-toast";

import { fetchNotes } from "../../services/noteService";
import NoteList from "../NoteList/NoteList";
import SearchBox from "../SearchBox/SearchBox";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

import css from "./App.module.css";
import Pagination from "../Pagination/Pagination";

export default function App() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [isOpen, setIsOpen] = useState(false);

  const handleSearch = useDebouncedCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, 400);

  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ["notes", search, page],
    queryFn: () => fetchNotes(search, page),
    placeholderData: keepPreviousData,
  });

  const { notes = [], totalPages = 0 } = data ?? {};

  useEffect(() => {
    if (
      !isLoading &&
      !isError &&
      !isFetching &&
      search.trim() &&
      notes.length === 0
    ) {
      toast.error("No notes found for your request.");
    }
  }, [search, isLoading, isError, isFetching, notes.length]);

  return (
    <div className={css.app}>
      <Toaster position="top-center" />

      <header className={css.toolbar}>
        <SearchBox onSubmit={handleSearch} searchedQuery={search} />

        {totalPages > 1 && (
          <Pagination
            pageCount={totalPages}
            currentPage={page}
            onPageChange={(p) => setPage(p)}
          />
        )}

        <button className={css.button} onClick={() => setIsOpen(true)}>
          Create note +
        </button>
      </header>

      {isLoading && <Loader />}
      {isError && <ErrorMessage />}

      {!isLoading && isFetching && (
        <div
          className={css.thinProgress}
          aria-hidden={!(!isLoading && isFetching)}
        />
      )}

      {!isLoading && !isError && !isFetching && notes.length === 0 && (
        <p className={css.status}>No notes found.</p>
      )}

      {notes.length > 0 && <NoteList notes={notes} />}

      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <NoteForm onCancel={() => setIsOpen(false)} />
        </Modal>
      )}
    </div>
  );
}
