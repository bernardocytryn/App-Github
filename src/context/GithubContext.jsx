import { createContext, useContext, useReducer } from "react";

const GithubContext = createContext();

function githubReducer(state, action) {
  switch (action.type) {
    case "SET_TOKEN":
      return { ...state, token: action.token };
    case "SET_USER":
      return { ...state, user: action.user };
    case "SET_REPOS":
      return { ...state, repos: action.repos };
    case "APPEND_REPOS":
      return { ...state, repos: [...state.repos, ...action.repos] };
    case "SET_ISSUES":
      return { ...state, issues: action.issues };
    case "SET_LOADING":
      return { ...state, loading: action.loading };
    case "SET_ERROR":
      return { ...state, error: action.error };
    default:
      return state;
  }
}

export function GithubProvider({ children }) {
  const [state, dispatch] = useReducer(githubReducer, {
    token: null,
    user: null,
    repos: [],
    issues: [],
    loading: false,
    error: null,
  });

  async function fetchUser(token) {
    dispatch({ type: "SET_LOADING", loading: true });
    try {
      const res = await fetch("https://api.github.com/user", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Token inválido");

      const user = await res.json();
      dispatch({ type: "SET_TOKEN", token });
      dispatch({ type: "SET_USER", user });
    } catch (error) {
      dispatch({ type: "SET_ERROR", error: error.message });
      throw error;
    } finally {
      dispatch({ type: "SET_LOADING", loading: false });
    }
  }

  async function fetchRepos(page = 1) {
    dispatch({ type: "SET_LOADING", loading: true });

    try {
      const res = await fetch(
        `https://api.github.com/user/repos?page=${page}&visibility=public&affiliation=owner`,
        { headers: { Authorization: `Bearer ${state.token}` } },
      );
      const repos = await res.json();
      if (page === 1) {
        dispatch({ type: "SET_REPOS", repos });
      } else {
        dispatch({ type: "APPEND_REPOS", repos });
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", error: error.message });
    } finally {
      dispatch({ type: "SET_LOADING", loading: false });
    }
  }

  async function fetchIssues() {
    dispatch({ type: "SET_LOADING", loading: true });
    try {
      const res = await fetch(
        "https://api.github.com/issues?filter=all&state=all",
        {
          headers: { Authorization: `Bearer ${state.token}` },
        },
      );
      const issues = await res.json();
      dispatch({ type: "SET_ISSUES", issues });
    } catch (error) {
      dispatch({ type: "SET_ERROR", error: error.message });
    } finally {
      dispatch({ type: "SET_LOADING", loading: false });
    }
  }

  async function alterarEstadoIssue(repoFullName, issueNumber, novoEstado) {
    try {
      const res = await fetch(
        `https://api.github.com/repos/${repoFullName}/issues/${issueNumber}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${state.token}`,
            Accept: "application/vnd.github.v3+json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ state: novoEstado }),
        },
      );

      if (res.ok) {
        fetchIssues();
      } else {
        const erroData = await res.json();
        Alert.alert(
          "Erro na API",
          erroData.message ||
            "Falha ao atualizar a issue. Verifique seu token.",
        );
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", error: error.message });
      Alert.alert("Erro", "Falha de conexão.");
    }
  }

  return (
    <GithubContext.Provider
      value={{ state, fetchUser, fetchRepos, fetchIssues, alterarEstadoIssue }}
    >
      {children}
    </GithubContext.Provider>
  );
}

export function useGithub() {
  return useContext(GithubContext);
}
