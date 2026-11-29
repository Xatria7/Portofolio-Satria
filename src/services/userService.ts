import type { DirectoryUser, DummyJsonUsersResponse } from "../types";

const BASE_API_URL = "https://dummyjson.com/users";

/**
 * Fetches directory users from the DummyJSON public API.
 */
export async function fetchUsers(signal?: AbortSignal): Promise<DirectoryUser[]> {
  const response = await fetch(`${BASE_API_URL}?limit=60`, { signal });

  if (!response.ok) {
    throw new Error(`Gagal memuat direktori mahasiswa (HTTP ${response.status}).`);
  }

  const data = (await response.json()) as DummyJsonUsersResponse;
  return data.users;
}

/**
 * Fetches a single directory user by ID from the DummyJSON public API.
 */
export async function fetchUserById(id: string, signal?: AbortSignal): Promise<DirectoryUser> {
  const response = await fetch(`${BASE_API_URL}/${encodeURIComponent(id)}`, { signal });

  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? "Data mahasiswa tidak ditemukan."
        : `Gagal memuat detail mahasiswa (HTTP ${response.status}).`
    );
  }

  return (await response.json()) as DirectoryUser;
}
