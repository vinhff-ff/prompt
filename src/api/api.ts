import axiosInstance from "./axios";

export const dataTaoAnh = async (body: any) => {
  const res = await axiosInstance.post(`/api/search/post`, body);
  return res.data;
};


export const dataTrending = async (body: any) => {
  const res = await axiosInstance.post(`/api/search/post`, body);
  return res.data;
};


export const getTopic = async () => {
  const res = await axiosInstance.get("/api/posts/options");
  return res.data;
};


export const creatPost = async (
  body: Record<string, any>,
  accessToken: string
) => {
  const formData = new FormData();

  Object.keys(body).forEach((key) => {
    if (body[key] !== undefined && body[key] !== null) {
      formData.append(key, body[key]);
    }
  });

  const res = await axiosInstance.post(
    "/api/create/post",
    formData,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data;
};

export const deletePost = async (id: string, token: string) => {
  const res = await axiosInstance.post(
    `/api/delete/post/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return res.data;
};

