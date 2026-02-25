import { api } from "@/lib/api";

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
  updated_at: string;
  deleted_at?: any;
}

export interface UserMeta {
  total: number;
  page: number;
  limit: number;
}

export interface UserResponse {
  status: string;
  data: {
    users: User[];
    meta: UserMeta;
  };
}

export const userService = {
  getAll: (params: any) =>
    api.get<UserResponse>("/users", { params }).then((res) => res.data),

  getById: (id: number | string) =>
    api
      .get<{ status: string; data: User }>(`/users/${id}`)
      .then((res) => res.data),

  create: (data: any) =>
    api
      .post<{ status: string; data: User }>("/users", data)
      .then((res) => res.data),

  update: (id: number | string, data: any) =>
    api
      .put<{ status: string; data: User }>(`/users/${id}`, data)
      .then((res) => res.data),

  archive: (id: number | string) =>
    api
      .delete<{ status: string; message: string }>(`/users/${id}`)
      .then((res) => res.data),

  restore: (id: number | string) =>
    api
      .post<{
        status: string;
        message: string;
        data: User;
      }>(`/users/${id}/restore`)
      .then((res) => res.data),

  permanentDelete: (id: number | string) =>
    api
      .delete<{ status: string; message: string }>(`/users/${id}/permanent`)
      .then((res) => res.data),
};
