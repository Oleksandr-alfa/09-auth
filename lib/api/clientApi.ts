"use client";


import type { CreateNote, Note } from "@/types/note";
import { nextServer } from "./api";
import type { User } from "@/types/user";





export interface RegisterRequest {
  email: string;
  password: string;
}

export interface NotesHttpResponse {
  notes: Note[];
  totalPages: number;
}

export const fetchNotes = async (
  search: string,
  page: number,
  tag?: string,
): Promise<NotesHttpResponse> => {
  const { data } = await nextServer.get<NotesHttpResponse>("/notes", {
    params: {
      search,
      page,
      perPage: 12,
      tag,
    },
  });
  return data;
};

export const createNote = async (newNote: CreateNote): Promise<Note> => {
  const res = await nextServer.post<Note>("/notes", newNote);
  return res.data;
};

export const deleteNote = async (id: string): Promise<Note> => {
  const res = await nextServer.delete<Note>(`/notes/${id}`);
  return res.data;
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const res = await nextServer.get<Note>(`/notes/${id}`);
  return res.data;
};

export const register = async ({ email, password }: RegisterRequest): Promise<User> => {
  const res = await nextServer.post<User>("/auth/register", { email, password });
  return res.data;
};

export const login = async ({ email, password }: RegisterRequest): Promise<User> => {   
  const res = await nextServer.post<User>("/auth/login", { email, password });
  return res.data;
};


type CheckSessionRequest = {
  success: boolean;
};

export const checkSession = async () => {
  const res = await nextServer.get<CheckSessionRequest>("/auth/session");
  return res.data.success;
};




export const getMe = async () => {
  const { data } = await nextServer.get<User>("/users/me");
  return data;
};

export const logout = async (): Promise<void> => {
  await nextServer.post("/auth/logout");
};

export type UpdateProfilePayload = {
  username?: string;
  avatar?: string;
};

export const updateMe = async (payload: UpdateProfilePayload): Promise<User> => {
  const { data } = await nextServer.patch('/users/me', payload);
  return data;
}