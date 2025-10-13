import { useState, useEffect } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
  // keepPreviousData,
} from "@tanstack/react-query";
import ReactPaginate from "react-paginate";
import { useDebouncedCallback } from "use-debounce";
import { Toaster, toast } from "react-hot-toast";

import { fetchNotes, deleteNote, createNote } from "../../services/noteService";
import NoteList from "../NoteList/NoteList";
import SearchBox from "../SearchBox/SearchBox";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

import css from "./App.module.css";
import cssP from "../Pagination/Pagination.module.css";

export default function App() {
  const qc = useQueryClient();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [isOpen, setIsOpen] = useState(false);

  const handleSearch = useDebouncedCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, 400);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["notes", search, page],
    queryFn: () => fetchNotes(search, page),
    // placeholderData: keepPreviousData,
  });

  const deleteMut = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notes"] });
      toast.success("Note deleted");
    },
    onError: () => toast.error("Delete failed"),
  });

  const createMut = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notes"] });
      setIsOpen(false);
      toast.success("Note created");
    },
    onError: () => toast.error("Failed to create note"),
  });

  const { notes = [], totalPages = 0 } = data ?? {};

  useEffect(() => {
    if (!isLoading && !isError && search.trim() && notes.length === 0) {
      toast.error("No notes found for your request.");
    }
  }, [search, isLoading, isError, notes.length]);

  return (
    <div className={css.app}>
      <Toaster position="top-center" />

      <header className={css.toolbar}>
        <SearchBox onSubmit={handleSearch} searchedQuery={search} />

        {totalPages > 1 && (
          <ReactPaginate
            breakLabel="..."
            nextLabel=">"
            previousLabel="<"
            onPageChange={({ selected }) => setPage(selected + 1)}
            pageRangeDisplayed={3}
            pageCount={totalPages}
            containerClassName={cssP.pagination}
            activeClassName={cssP.active}
            forcePage={page - 1}
          />
        )}

        <button className={css.button} onClick={() => setIsOpen(true)}>
          Create note +
        </button>
      </header>

      {isLoading && <Loader />}
      {isError && <ErrorMessage />}

      {!isLoading && !isError && notes.length === 0 && (
        <p className={css.status}>No notes found.</p>
      )}

      {notes.length > 0 && (
        <NoteList notes={notes} onDelete={(id) => deleteMut.mutate(id)} />
      )}

      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <NoteForm
            onCancel={() => setIsOpen(false)}
            onSubmit={(values) => createMut.mutate(values)}
          />
        </Modal>
      )}
    </div>
  );
}
