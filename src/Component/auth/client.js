import { useEffect, useState } from "react";

const API_URL = "https://server-sage-xi-57.vercel.app/api";

export const useSession = () => {
  const [session, setSession] = useState({
    data: null,
    isPending: true,
    error: null,
  });

  const fetchSession = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      return setSession({
        data: null,
        isPending: false,
        error: null,
      });
    }

    try {
      const res = await fetch(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await res.json();

      if (!res.ok) {
        localStorage.removeItem("token");

        return setSession({
          data: null,
          isPending: false,
          error: result.message,
        });
      }

      setSession({
        data: {
          user: result.user,
          session: {
            id: "session_id",
            token,
          },
        },
        isPending: false,
        error: null,
      });
    } catch (err) {
      setSession({
        data: null,
        isPending: false,
        error: err.message,
      });
    }
  };

  useEffect(() => {
    fetchSession();

    window.addEventListener("auth-change", fetchSession);

    return () => {
      window.removeEventListener("auth-change", fetchSession);
    };
  }, []);

  return {
    ...session,
    refetch: fetchSession,
  };
};

const authRequest = async (url, body) => {
  const res = await fetch(`${API_URL}${url}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.dispatchEvent(new Event("auth-change"));
  }

  return { data };
};

export const authClient = {
  signUp: {
    email: ({ name, email, password }) =>
      authRequest("/auth/signup", {
        name,
        email,
        password,
      }),
  },

  signIn: {
    email: ({ email, password }) =>
      authRequest("/auth/signin", {
        email,
        password,
      }),
  },

  signOut: async () => {
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("auth-change"));

    return {
      data: true,
    };
  },

  useSession,
};

export const { signUp, signIn } = authClient;
