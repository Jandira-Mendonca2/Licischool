import React, {
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import schoolBg from "../assets/image/school_bg_3d.png";
import { getSchools } from "../services/schoolService";

const Login = () => {
  const navigate = useNavigate();
  const [isLoginMode, setIsLoginMode] =
    useState(true);
  const [username, setUsername] =
    useState("");
  const [
    studentNumber,
    setStudentNumber,
  ] = useState("");
  const [login, setLogin] =
    useState("");
  const [
    selectedSchool,
    setSelectedSchool,
  ] = useState("");
  const [newSchool, setNewSchool] =
    useState("");
  const [schools, setSchools] =
    useState([]);
  const [
    loadingSchools,
    setLoadingSchools,
  ] = useState(true);
  const [email, setEmail] =
    useState("");
  const [password, setPassword] =
    useState("");
  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  useEffect(() => {
    getSchools()
      .then((res) =>
        setSchools(
          res.data.results ||
            res.data ||
            [],
        ),
      )
      .catch((err) =>
        console.error(
          "Erro ao carregar escolas:",
          err,
        ),
      )
      .finally(() =>
        setLoadingSchools(false),
      );
  }, []);

  const schoolPayload = useMemo(() => {
    if (selectedSchool === "__new__") {
      return newSchool.trim();
    }
    return selectedSchool;
  }, [selectedSchool, newSchool]);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert(
        "As palavras-passes estão diferentes",
      );
      return;
    }

    if (!schoolPayload) {
      alert(
        "Selecione uma escola existente ou adicione uma nova.",
      );
      return;
    }

    const usernameFormatado = username
      .trim()
      .replace(/\s+/g, "_")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/v1/register/",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            username: usernameFormatado,
            studentNumber,
            school: schoolPayload,
            email,
            password,
            role: "student",
          }),
        },
      );

      const data =
        await response.json();

      if (response.ok) {
        alert(
          "Usuário criado com sucesso!",
        );

        if (
          schoolPayload &&
          !schools.some(
            (school) =>
              school.nome ===
              schoolPayload,
          )
        ) {
          const refreshed =
            await getSchools();
          setSchools(
            refreshed.data.results ||
              refreshed.data ||
              [],
          );
        }

        setUsername("");
        setStudentNumber("");
        setSelectedSchool("");
        setNewSchool("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setIsLoginMode(true);
        navigate("/landingPageP");
      } else {
        console.log(data);
        if (typeof data === "object") {
          alert(
            JSON.stringify(
              data,
              null,
              2,
            ),
          );
        } else {
          alert(data);
        }
      }
    } catch (error) {
      console.error(error);
      alert(
        "Erro ao cadastrar utilizador.",
      );
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/v1/login/",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            login,
            password,
          }),
        },
      );

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          `Erro no login: ${data.error || "erro desconhecido"}`,
        );
        return;
      }

      if (data.requires_otp) {
        navigate("/verifyOTP", {
          state: {
            userId: data.user_id,
          },
        });
        return;
      }

      localStorage.setItem(
        "token",
        data.access,
      );

      if (data.role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/landingPageP");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-black">
      <div
        className="absolute inset-0 z-0 opacity-80"
        style={{
          backgroundImage: `url(${schoolBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          animation:
            "panZoomBg 25s infinite alternate ease-in-out",
        }}
      />

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4 overflow-y-auto">
        <div className="formul w-[90%] max-w-md bg-white p-6 md:p-8 rounded-2xl shadow-2xl max-h-[92vh] overflow-y-auto">
          <div className="flex justify-center mb-4">
            <h2 className="text-2xl md:text-3xl font-semibold text-center">
              {isLoginMode
                ? "Entrar"
                : "Cadastrar"}
            </h2>
          </div>

          <div className="relative flex h-12 mb-6 border border-gray-300 rounded-full overflow-hidden">
            <button
              onClick={() =>
                setIsLoginMode(true)
              }
              className={`w-1/2 text-lg font-medium transition-all z-10 ${isLoginMode ? "text-white" : "text-black"}`}
            >
              Entrar
            </button>
            <button
              onClick={() =>
                setIsLoginMode(false)
              }
              className={`w-1/2 text-lg font-medium transition-all z-10 ${!isLoginMode ? "text-white" : "text-black"}`}
            >
              Cadastrar
            </button>
            <div
              className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-green-700 via-lime-600 to-lime-200 ${isLoginMode ? "left-0" : "left-1/2"}`}
            />
          </div>

          <form
            onSubmit={
              isLoginMode
                ? handleLogin
                : handleRegister
            }
            className="space-y-4 pr-1"
          >
            {!isLoginMode && (
              <input
                type="text"
                placeholder="Nome"
                required
                className="w-full px-4 py-3 text-sm md:text-base border-b-2 border-gray-300 outline-none focus:border-green-500 placeholder-gray-400"
                value={username}
                onChange={(e) =>
                  setUsername(
                    e.target.value,
                  )
                }
              />
            )}

            {!isLoginMode && (
              <select
                value={selectedSchool}
                onChange={(e) =>
                  setSelectedSchool(
                    e.target.value,
                  )
                }
                required
                className="w-full px-4 py-3 text-sm md:text-base border-b-2 border-gray-300 outline-none focus:border-green-500 bg-white"
              >
                <option value="">
                  {loadingSchools
                    ? "Carregando escolas..."
                    : "Selecione a instituição académica"}
                </option>
                {schools.map(
                  (school) => (
                    <option
                      key={school.id}
                      value={
                        school.nome
                      }
                    >
                      {school.nome}
                    </option>
                  ),
                )}
                <option value="__new__">
                  Outra escola
                </option>
              </select>
            )}

            {!isLoginMode &&
              selectedSchool ===
                "__new__" && (
                <input
                  type="text"
                  placeholder="Digite o nome da nova instituição"
                  required
                  className="w-full px-4 py-3 text-sm md:text-base border-b-2 border-gray-300 outline-none focus:border-green-500 placeholder-gray-400"
                  value={newSchool}
                  onChange={(e) =>
                    setNewSchool(
                      e.target.value,
                    )
                  }
                />
              )}

            {!isLoginMode && (
              <input
                type="text"
                placeholder="Número de estudante"
                maxLength={6}
                required
                value={studentNumber}
                onChange={(e) =>
                  setStudentNumber(
                    e.target.value,
                  )
                }
                className="w-full px-4 py-3 text-sm md:text-base border-b-2 border-gray-300 outline-none focus:border-green-500 placeholder-gray-400"
              />
            )}

            {isLoginMode && (
              <input
                type="text"
                placeholder="Número de estudante, funcionário ou email"
                value={login}
                onChange={(e) =>
                  setLogin(
                    e.target.value,
                  )
                }
                required
                className="w-full px-4 py-3 text-sm md:text-base border-b-2 border-gray-300 outline-none focus:border-green-500 placeholder-gray-400"
              />
            )}

            {!isLoginMode && (
              <input
                type="email"
                placeholder="Email"
                required
                className="w-full px-4 py-3 text-sm md:text-base border-b-2 border-gray-300 outline-none focus:border-green-500 placeholder-gray-400"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value,
                  )
                }
              />
            )}

            <input
              type="password"
              placeholder="Palavra-passe"
              required
              className="w-full px-4 py-3 text-sm md:text-base border-b-2 border-gray-300 outline-none focus:border-green-500 placeholder-gray-400"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value,
                )
              }
            />

            {!isLoginMode && (
              <input
                type="password"
                placeholder="Confirmar palavra-passe"
                required
                className="w-full px-4 py-3 text-sm md:text-base border-b-2 border-gray-300 outline-none focus:border-green-500 placeholder-gray-400"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value,
                  )
                }
              />
            )}

            {isLoginMode && (
              <div className="text-right">
                <p className="text-green-600 hover:underline">
                  Esqueceu a
                  palavra-passe?
                </p>
              </div>
            )}

            <button className="w-full py-2 text-sm md:text-lg bg-gradient-to-r from-green-700 mt-3 via-lime-600 to-lime-200 text-white rounded-full font-medium hover:opacity-90 transition">
              {isLoginMode
                ? "Entrar"
                : "Cadastrar"}
            </button>

            <p className="text-center text-gray-600">
              {isLoginMode
                ? "Não possui uma conta?"
                : "Já possuo uma conta."}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setIsLoginMode(
                    !isLoginMode,
                  );
                }}
                className="text-green-600 hover:underline"
              >
                {" "}
                {isLoginMode
                  ? "Cadastrar agora"
                  : "Entrar"}
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
