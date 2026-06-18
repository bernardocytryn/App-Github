import { createContext, useContext, useReducer } from "react";

const AuthContext = createContext();

function authReducer(state, action) {
  switch (action.type) {
    case "CADASTRAR":
      return {
        ...state,
        cadastro: { usuario: action.usuario, senha: action.senha },
      };
    case "LOGIN":
      return { ...state, logado: true };
    case "LOGOUT":
      return { ...state, logado: false };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, {
    cadastro: null,
    logado: false,
  });

  function cadastrar(usuario, senha) {
    dispatch({ type: "CADASTRAR", usuario, senha });
  }

  async function login(usuario, senha) {
    if (
      usuario !== state.cadastro?.usuario ||
      senha !== state.cadastro?.senha
    ) {
      throw new Error("Usuario ou senha inválidos");
    }
    dispatch({ type: "LOGIN" });
  }

  async function logout() {
    dispatch({ type: "LOGOUT" });
  }

  return (
    <AuthContext.Provider value={{ state, cadastrar, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
