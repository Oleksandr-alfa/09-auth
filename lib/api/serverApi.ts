
import { NotesHttpResponse } from '@/lib/api/clientApi';
import type { Note } from "@/types/note";
import { nextServer } from "./api";

import { cookies } from "next/headers";
import { User } from '@/types/user';


export const fetchNotes = async (
  search: string,
  page: number,
  tag?: string,
): Promise<NotesHttpResponse> => {
  const { data } = await nextServer.get<NotesHttpResponse>("/", {
    params: {
      search,
      page,
      perPage: 12,
      tag,
    },
    headers:
      { Cookie: cookieStore.toString(), }
  });
  return data;
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const res = await nextServer.get<Note>(`/${id}`, {
    headers:
      { Cookie: cookieStore.toString(), }
  });
  return res.data;
};



export const checkServerSession = async () => {
  const cookieStore = await cookies();
  const res = await nextServer.get('/auth/session', {
    headers:
      { Cookie: cookieStore.toString(), },
  }
  );

  return res;
};


export const getMe = async (): Promise<User> => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get('/users/me', {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};