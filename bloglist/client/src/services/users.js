const baseUrl = import.meta.env.DEV ? "/api/users" : `${import.meta.env.VITE_API_URL}/api/users`;

const getAll = async () => {
  const response = await fetch(baseUrl);
  if (!response.ok) {
    throw new Error("failed to fetch users");
  };
  return response.json();
};

const getOne = async (username) => {
  const response = await fetch(`${baseUrl}/${username}`);
  if (!response.ok) {
    throw new Error("user not found");
  };
  return response.json();
};

export default { getAll, getOne };
