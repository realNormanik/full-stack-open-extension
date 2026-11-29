const getAll = async () => {
  const response = await fetch("/api/users");
  if (!response.ok) {
    throw new Error("failed to fetch users");
  };
  return response.json();
};

const getOne = async (username) => {
  const response = await fetch(`/api/users/${username}`);
  if (!response.ok) {
    throw new Error("user not found");
  };
  return response.json();
};

export default { getAll, getOne };
