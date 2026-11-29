import useUserStore from "../stores/userStore";

const baseUrl = import.meta.env.DEV ? "/api/blogs" : `${import.meta.env.VITE_API_URL}/api/blogs`;

const authHeader = () => {
  const token = useUserStore.getState().user?.token;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const getAll = async () => {
  const response = await fetch(baseUrl);
  if (!response.ok) {
    throw new Error("failed to fetch blogs");
  };
  return response.json();
};

const create = async (newBlog) => {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${useUserStore.getState().user?.token}`,
    },
    body: JSON.stringify(newBlog),
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || "failed to create blog");
  };
  return response.json();
};

const update = async (blog) => {
  const response = await fetch(`${baseUrl}/${blog.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(blog),
  });
  if (!response.ok) {
    throw new Error("failed to update blog");
  };
  return response.json();
};

const remove = async (id) => {
  const response = await fetch(`${baseUrl}/${id}`, { method: "DELETE" });
  if (!response.ok) {
    throw new Error("failed to delete blog");
  };
};

const addComment = async (id, comment) => {
  const response = await fetch(`${baseUrl}/${id}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
    },
    body: JSON.stringify({ comment }),
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || "failed to add comment");
  };
  return response.json();
};

export default { getAll, create, update, remove, addComment };
