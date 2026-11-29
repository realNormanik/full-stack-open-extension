const login = async (credentials) => {
  const response = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || "login failed");
  };
  return response.json();
};

export default { login };
