import React, {
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import { getSchools } from "../services/schoolService";
import api from "../services/api";

function Cadastro() {
  const navigate = useNavigate();
  const [username, setUsername] =
    useState("");
  const [
    studentNumber,
    setStudentNumber,
  ] = useState("");
  const [
    workerNumber,
    setWorkerNumber,
  ] = useState("");
  const [
    selectedSchool,
    setSelectedSchool,
  ] = useState("");
  const [newSchool, setNewSchool] =
    useState("");
  const [schools, setSchools] =
    useState([]);
  const [email, setEmail] =
    useState("");
  const [password, setPassword] =
    useState("");
  const [role, setRole] = useState("");
  const [isTutor, setIsTutor] =
    useState(false);
  const [anoTutoria, setAnoTutoria] =
    useState("");
  const [loading, setLoading] =
    useState(false);
  const [
    loadingSchools,
    setLoadingSchools,
  ] = useState(true);
  const [instituicoes, setInstituicoes] = useState([]);
  const [selectedInstituicao, setSelectedInstituicao] = useState("");
  const [newInstituicao, setNewInstituicao] = useState("");
  const [novoInstEmail, setNovoInstEmail] = useState("");
  const [novoInstTelefone, setNovoInstTelefone] = useState("");
  const [licencaPlano, setLicencaPlano] = useState("BASICO");
  const [licencaInicio, setLicencaInicio] = useState("");
  const [licencaFim, setLicencaFim] = useState("");
  const [loadingInst, setLoadingInst] = useState(true);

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

  useEffect(() => {
    api.get("instituicoes/")
      .then((res) =>
        setInstituicoes(res.data.results || res.data || [])
      )
      .catch((err) =>
        console.error("Erro ao carregar instituições:", err)
      )
      .finally(() => setLoadingInst(false));
  }, []);

  const schoolPayload = useMemo(() => {
    if (selectedSchool === "__new__") {
      return newSchool.trim();
    }
    return selectedSchool;
  }, [selectedSchool, newSchool]);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!schoolPayload) {
      alert(
        "Selecione uma escola existente ou adicione uma nova.",
      );
      return;
    }

    setLoading(true);

    try {
      const usernameFormatado = username
        .trim()
        .replace(/\s+/g, "_")
        .normalize("NFD")
        .replace(
          /[\u0300-\u036f]/g,
          "",
        );

      let instituicaoId = null;

      if (role === "admin") {
        if (selectedInstituicao === "__new__") {
          const instRes = await api.post("instituicoes/", {
            nome: newInstituicao.trim(),
            email: novoInstEmail || email,
            telefone: novoInstTelefone || null,
          })
          const novaInst = instRes.data

          await api.post("licencas/", {
            instituicao: novaInst.id,
            plano: licencaPlano,
            data_inicio: licencaInicio,
            data_fim: licencaFim,
            ativa: true,
          })

          instituicaoId = novaInst.id
        } else if (selectedInstituicao) {
          instituicaoId = Number(selectedInstituicao)
        }
      }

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
            email,
            password,
            role,
            studentNumber:
              role === "student"
                ? studentNumber
                : null,
            workerNumber:
              role !== "student"
                ? workerNumber
                : null,
            school: schoolPayload,
            is_tutor: isTutor,
            anoTutoria:
              anoTutoria || null,
            instituicao: instituicaoId,
          }),
        },
      );

      const data =
        await response.json();

      if (response.ok) {
        alert(
          "Utilizador cadastrado com sucesso!",
        );
        setUsername("");
        setStudentNumber("");
        setWorkerNumber("");
        setSelectedSchool("");
        setNewSchool("");
        setEmail("");
        setPassword("");
        setRole("");
        setIsTutor(false);
        setAnoTutoria("");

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

        navigate(
          role === "admin"
            ? "/dashboard"
            : "/landingPageP",
        );
      } else {
        alert(JSON.stringify(data));
      }
    } catch (error) {
      alert(
        "Erro ao conectar ao servidor.",
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4 py-6 overflow-y-auto">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md max-h-[92vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-center mb-6">
          Cadastro de Utilizadores
        </h2>

        <form
          onSubmit={handleRegister}
          className="space-y-4 pr-1"
        >
          <div>
            <label className="block mb-1">
              Nome
            </label>
            <input
              type="text"
              placeholder="Nome completo"
              value={username}
              onChange={(e) =>
                setUsername(
                  e.target.value,
                )
              }
              required
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label className="block mb-1">
              Número de Estudante ou
              funcionário
            </label>
            <input
              type="text"
              placeholder={
                role === "student"
                  ? "Ex: 123456"
                  : "Ex: Pr123456 ou Ad123456"
              }
              value={
                role === "student"
                  ? studentNumber
                  : workerNumber
              }
              onChange={(e) => {
                if (
                  role === "student"
                ) {
                  setStudentNumber(
                    e.target.value,
                  );
                } else {
                  setWorkerNumber(
                    e.target.value,
                  );
                }
              }}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label className="block mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="email@escola.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label className="block mb-1">
              Escola / Instituição
            </label>
            <select
              value={selectedSchool}
              onChange={(e) =>
                setSelectedSchool(
                  e.target.value,
                )
              }
              required
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="">
                {loadingSchools
                  ? "Carregando escolas..."
                  : "Selecione uma escola"}
              </option>
              {schools.map((school) => (
                <option
                  key={school.id}
                  value={school.nome}
                >
                  {school.nome}
                </option>
              ))}
              <option value="__new__">
                Outra escola
              </option>
            </select>
          </div>

          {selectedSchool ===
            "__new__" && (
            <div>
              <label className="block mb-1">
                Nova escola
              </label>
              <input
                type="text"
                placeholder="Digite o nome da nova instituição"
                value={newSchool}
                onChange={(e) =>
                  setNewSchool(
                    e.target.value,
                  )
                }
                required
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>
          )}

          <div>
            <label className="block mb-1">
              Palavra-passe
            </label>
            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value,
                )
              }
              required
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label className="block mb-1">
              Tipo de Utilizador
            </label>
            <select
              value={role}
              onChange={(e) =>
                setRole(e.target.value)
              }
              required
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="">
                Selecione uma opção:
              </option>
              <option value="student">
                Estudante
              </option>
              <option value="teacher">
                Professor
              </option>
              <option value="admin">
                Administrador
              </option>
            </select>
          </div>

          {role === "teacher" && (
            <div>
              <label className="block mb-1">
                Professor Tutor?
              </label>
              <select
                value={
                  isTutor
                    ? "true"
                    : "false"
                }
                onChange={(e) =>
                  setIsTutor(
                    e.target.value ===
                      "true",
                  )
                }
                className="w-full border rounded-lg px-4 py-2"
              >
                <option value="false">
                  Não
                </option>
                <option value="true">
                  Sim
                </option>
              </select>
            </div>
          )}

          {role === "teacher" &&
            isTutor && (
              <div>
                <label className="block mb-2 font-medium">
                  Ano de Início das
                  Funções de Tutor
                </label>
                <input
                  type="number"
                  min="2000"
                  max={new Date().getFullYear()}
                  placeholder="Ex: 2024"
                  value={anoTutoria}
                  onChange={(e) =>
                    setAnoTutoria(
                      e.target.value,
                    )
                  }
                  className="w-full px-4 py-3 border rounded-lg"
                  required
                />
              </div>
            )}

          {role === "admin" && (
            <>
              <hr className="border-slate-200" />
              <h3 className="font-semibold text-sm text-slate-700">Instituição e Licença</h3>

              <div>
                <label className="block mb-1">Instituição</label>
                <select
                  value={selectedInstituicao}
                  onChange={(e) => setSelectedInstituicao(e.target.value)}
                  required
                  className="w-full border rounded-lg px-4 py-2"
                >
                  <option value="">
                    {loadingInst ? "Carregando..." : "Selecione uma instituição"}
                  </option>
                  {instituicoes.map((inst) => (
                    <option key={inst.id} value={inst.id}>
                      {inst.nome}
                    </option>
                  ))}
                  <option value="__new__">Nova instituição</option>
                </select>
              </div>

              {selectedInstituicao === "__new__" && (
                <>
                  <div>
                    <label className="block mb-1">Nome da nova instituição</label>
                    <input
                      type="text"
                      placeholder="Ex: Universidade X"
                      value={newInstituicao}
                      onChange={(e) => setNewInstituicao(e.target.value)}
                      required
                      className="w-full border rounded-lg px-4 py-2"
                    />
                  </div>
                  <div>
                    <label className="block mb-1">Email da instituição</label>
                    <input
                      type="email"
                      placeholder="email@instituicao.com"
                      value={novoInstEmail}
                      onChange={(e) => setNovoInstEmail(e.target.value)}
                      className="w-full border rounded-lg px-4 py-2"
                    />
                  </div>
                  <div>
                    <label className="block mb-1">Telefone</label>
                    <input
                      type="text"
                      placeholder="+244 900 000 000"
                      value={novoInstTelefone}
                      onChange={(e) => setNovoInstTelefone(e.target.value)}
                      className="w-full border rounded-lg px-4 py-2"
                    />
                  </div>
                  <div>
                    <label className="block mb-1">Plano da Licença</label>
                    <select
                      value={licencaPlano}
                      onChange={(e) => setLicencaPlano(e.target.value)}
                      className="w-full border rounded-lg px-4 py-2"
                    >
                      <option value="BASICO">Básico (500 estudantes)</option>
                      <option value="PREMIUM">Premium (5000 estudantes)</option>
                      <option value="ENTERPRISE">Enterprise (Ilimitado)</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1">Data de Início</label>
                      <input
                        type="date"
                        value={licencaInicio}
                        onChange={(e) => setLicencaInicio(e.target.value)}
                        required
                        className="w-full border rounded-lg px-4 py-2"
                      />
                    </div>
                    <div>
                      <label className="block mb-1">Expira em</label>
                      <input
                        type="datetime-local"
                        value={licencaFim}
                        onChange={(e) => setLicencaFim(e.target.value)}
                        required
                        className="w-full border rounded-lg px-4 py-2"
                      />
                    </div>
                  </div>
                </>
              )}
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition disabled:opacity-60"
          >
            {loading
              ? "A cadastrar..."
              : "Cadastrar"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Cadastro;
