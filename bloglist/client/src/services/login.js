const baseUrl = import.meta.env.DEV ? "/api/login" : `${import.meta.env.VITE_API_URL}/api/login`;

const login = async (credentials) => {
  const response = await fetch(baseUrl, {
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
