// src/services/noteService.ts
import axios, { type AxiosInstance } from "axios";
import type { Note, NotesResponse, NoteTag } from "../types/note";

const NOTEHUB_TOKEN = import.meta.env.VITE_NOTEHUB_TOKEN as string;

const api: AxiosInstance = axios.create({
  baseURL: "https://notehub-public.goit.study",
  headers: { Authorization: `Bearer ${NOTEHUB_TOKEN}` },
});

export interface CreateNoteInput {
  title: string;
  content: string;
  tag: NoteTag;
}

// запит для отримання колекції нотаток
export async function fetchNotes(search: string, page: number): Promise<NotesResponse> {
  const params = { perPage: 12, search, page, sortBy: "created" };
  const { data } = await api.get<NotesResponse>("/api/notes", { params });
  return data;
}

// запит для створення нової нотатки
export async function createNote(input: CreateNoteInput): Promise<Note> {
  const { data } = await api.post<Note>("/api/notes", input);
  return data;
}

//запит для видалення нотатки
export async function deleteNote(id: string): Promise<void> {
  await api.delete(`/api/notes/${id}`);
}