import React, {
  useState,
  useEffect,
} from "react";
import {
  FaChalkboardTeacher,
  FaClock,
  FaUsers,
  FaSearch,
  FaFileAlt,
  FaDownload,
  FaPlus,
} from "react-icons/fa";
import { BsPlusLg } from "react-icons/bs";
import Navbar2 from "../components/navBar/navBar2";
import Footer from "../components/footer/footer";
import api from "../services/api";
import { getCategorias } from "../services/categoryService";
import { toMediaUrl } from "../utils/media";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
function LocationMarker({
  setExpForm,
}) {
  const [position, setPosition] =
    useState(null);

  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;

      setPosition([lat, lng]);

      setExpForm((prev) => ({
        ...prev,
        latitude: lat,
        longitude: lng,
      }));
    },
  });

  return position ? (
    <Marker position={position} />
  ) : null;
}

function ExplicacoesPage() {
  const [search, setSearch] =
    useState("");
  const [explicacoes, setExplicacoes] =
    useState([]);
  const [resumos, setResumos] =
    useState([]);
  const [resumoSearch, setResumoSearch] =
    useState("");

  // Modais
  const [
    showExpModal,
    setShowExpModal,
  ] = useState(false);
  const [
    showResumoModal,
    setShowResumoModal,
  ] = useState(false);
  const [categorias, setCategorias] =
    useState([]);

  const [
    novaProvincia,
    setNovaProvincia,
  ] = useState("");

  const [
    novoMunicipio,
    setNovoMunicipio,
  ] = useState("");

  const [resumoFile, setResumoFile] =
    useState(null);
  const [
    expImageFile,
    setExpImageFile,
  ] = useState(null);
  // Formulários
  const [expForm, setExpForm] =
    useState({
      titulo: "",
      descricao: "",
      categoria: "",
      published: true,
      disciplina: "",
      explicador: "",
      horario: "",
      vagas: "",
      nivel: "1º Ano",

      provincia: "",
      municipio: "",
      endereco: "",

      latitude: "",
      longitude: "",
    });

  let [provincias, setProvincias] =
    useState({
      Luanda: [
        "Belas",
        "Cacuaco",
        "Cazenga",
        "Kilamba Kiaxi",
        "Luanda",
        "Talatona",
        "Viana",
      ],

      Benguela: [
        "Benguela",
        "Lobito",
        "Baía Farta",
      ],

      Huambo: [
        "Huambo",
        "Caála",
        "Longonjo",
      ],
    });

  const criarLocalizacao = async () => {
    if (
      !expForm.provincia &&
      !expForm.municipio &&
      !expForm.endereco &&
      !expForm.latitude &&
      !expForm.longitude
    ) {
      return null;
    }

    const response = await api.post(
      "localizacoes/",
      {
        provincia:
          expForm.provincia ||
          "Não informado",
        municipio:
          expForm.municipio ||
          "Não informado",
        endereco:
          expForm.endereco ||
          "Não informado",
        latitude: expForm.latitude,
        longitude: expForm.longitude,
      },
    );
    return response.data;
  };
  const [resumoForm, setResumoForm] =
    useState({
      titulo: "",
      disciplina: "",
      autor: "",
      anoLectivo: "2026",
      anoCurricular: "1º Ano",
      tipo: "Estudante",
      doc: "",
    });

  const fetchExplicacoes = () => {
    api
      .get("explicacoes/")
      .then((res) =>
        setExplicacoes(
          res.data.results || res.data,
        ),
      )
      .catch((err) =>
        console.error(
          "Error fetching explanations:",
          err,
        ),
      );
  };

  const fetchResumos = () => {
    api
      .get("resumos/")
      .then((res) =>
        setResumos(
          res.data.results || res.data,
        ),
      )
      .catch((err) =>
        console.error(
          "Error fetching resumos:",
          err,
        ),
      );
  };

  useEffect(() => {
    fetchExplicacoes();
    fetchResumos();
    getCategorias()
      .then((res) =>
        setCategorias(
          res.data.results || res.data,
        ),
      )
      .catch((err) =>
        console.error(
          "Erro ao carregar categorias:",
          err,
        ),
      );
  }, []);

  // const handleAddExplicacao = async () => {
  //   if (!expForm.disciplina || !expForm.explicador || !expForm.horario || !expForm.vagas) {
  //     alert("Por favor, preencha todos os campos da explicação.");
  //     return;
  //   }

  //   try {
  //     const response = await fetch("http://127.0.0.1:8000/api/v1/explicacoes/", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         disciplina: expForm.disciplina,
  //         explicador: expForm.explicador,
  //         horario: expForm.horario,
  //         vagas: Number(expForm.vagas),
  //         nivel: expForm.nivel,
  //       }),
  //     });

  //     if (response.ok) {
  //       fetchExplicacoes();
  //       setExpForm({ disciplina: "", explicador: "", horario: "", vagas: "", nivel: "1º Ano" });
  //       setShowExpModal(false);
  //     } else {
  //       alert("Erro ao criar explicação.");
  //     }
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };
  const handleAddExplicacao =
    async () => {
      try {
        const localizacao =
          await criarLocalizacao();

        const formData = new FormData();
        formData.append(
          "titulo",
          expForm.titulo ||
            expForm.disciplina ||
            "Explicação",
        );
        formData.append(
          "descricao",
          expForm.descricao,
        );
        formData.append(
          "categoria",
          expForm.categoria,
        );
        formData.append(
          "published",
          expForm.published,
        );
        formData.append(
          "disciplina",
          expForm.disciplina ||
            expForm.titulo ||
            "Explicação",
        );
        formData.append(
          "explicador",
          expForm.explicador ||
            "A definir",
        );
        formData.append(
          "horario",
          expForm.horario ||
            "A combinar",
        );
        formData.append(
          "vagas",
          Number(expForm.vagas || 0),
        );
        formData.append(
          "nivel",
          expForm.nivel ||
            "Não informado",
        );
        if (localizacao?.id) {
          formData.append(
            "localizacao_id",
            localizacao.id,
          );
        }
        if (expImageFile) {
          formData.append(
            "imagem",
            expImageFile,
          );
        }

        await api.post(
          "explicacoes/",
          formData,
        );

        fetchExplicacoes();

        setExpForm({
          titulo: "",
          descricao: "",
          categoria: "",
          published: true,
          disciplina: "",
          explicador: "",
          horario: "",
          vagas: "",
          nivel: "1º Ano",

          provincia: "",
          municipio: "",
          endereco: "",

          latitude: "",
          longitude: "",
        });

        setExpImageFile(null);
        setShowExpModal(false);
      } catch (err) {
        alert(
          "Erro ao criar explicação.",
        );
      }
    };

  const handleAddResumo = async () => {
    if (
      !resumoForm.titulo ||
      !resumoForm.disciplina ||
      !resumoForm.autor ||
      !resumoFile
    ) {
      alert(
        "Por favor, preencha todos os campos do resumo e selecione o documento.",
      );
      return;
    }

    try {
      const formData = new FormData();
      formData.append(
        "titulo",
        resumoForm.titulo,
      );
      formData.append(
        "disciplina",
        resumoForm.disciplina,
      );
      formData.append(
        "autor",
        resumoForm.autor,
      );
      formData.append(
        "anoLectivo",
        resumoForm.anoLectivo,
      );
      formData.append(
        "anoCurricular",
        resumoForm.anoCurricular,
      );
      formData.append(
        "tipo",
        resumoForm.tipo,
      );
      if (resumoFile) {
        formData.append(
          "file_url",
          resumoFile,
        );
      }

      await api.post(
        "resumos/",
        formData,
      );
      fetchResumos();
      setResumoForm({
        titulo: "",
        disciplina: "",
        autor: "",
        anoLectivo: "2026",
        anoCurricular: "1º Ano",
        tipo: "Estudante",
      });
      setResumoFile(null);
      setShowResumoModal(false);
    } catch (err) {
      console.error(err);
      alert("Erro ao publicar resumo.");
    }
  };

  const handleReservarVaga = async (
    id,
    currentVagas,
  ) => {
    if (currentVagas <= 0) {
      alert(
        "Desculpe, não há vagas disponíveis.",
      );
      return;
    }

    try {
      await api.patch(
        `explicacoes/${id}/`,
        { vagas: currentVagas - 1 },
      );
      alert(
        "Vaga reservada com sucesso!",
      );
      fetchExplicacoes();
    } catch (err) {
      console.error(err);
      alert("Erro ao reservar vaga.");
    }
  };

  const filteredExplicacoes =
    explicacoes.filter(
      (exp) => {
        if (!search) return true;
        const text = [exp.disciplina, exp.explicador, exp.nivel, exp.titulo, exp.descricao]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return text.includes(search.toLowerCase());
      }
    );

  const obterLocalizacao = () => {
    if (!navigator.geolocation) {
      alert(
        "Geolocalização não suportada.",
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // setExpForm({
        //   ...expForm,
        //   latitude: position.coords.latitude,
        //   longitude: position.coords.longitude,
        // });
        setExpForm((prev) => ({
          ...prev,
          latitude:
            position.coords.latitude,
          longitude:
            position.coords.longitude,
        }));
      },
      (error) => {
        console.log(error);
        alert(
          "Não foi possível obter a localização.",
        );
      },
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar2 />

      {/* HERO */}
      <section className="min-h-screen flex items-center bg-gradient-to-r from-green-800 via-green-700 to-lime-500 dark:from-gray-950 dark:via-gray-900 dark:to-black text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT */}
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Plataforma de
                <span className="block text-lime-200">
                  Explicações Académicas
                </span>
              </h1>
              <p className="mt-6 text-lg text-gray-100 leading-relaxed">
                Encontre explicadores
                qualificados, veja
                horários disponíveis e
                reserve a sua vaga em
                diferentes áreas
                académicas.
              </p>
              <div className="flex gap-4 mt-8 flex-wrap">
                <a
                  href="#explicacoes-section"
                  className="bg-white text-green-800 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
                >
                  Explorar Explicações
                </a>
                <a
                  href="#resumos-section"
                  className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-green-800 transition"
                >
                  Resumos & Simulados
                </a>
              </div>
            </div>

            {/* RIGHT CARDS */}
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
                <FaChalkboardTeacher className="text-4xl text-lime-200 mb-4" />
                <h2 className="text-4xl font-bold">
                  120+
                </h2>
                <p className="mt-2 text-gray-100">
                  Explicadores
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
                <FaUsers className="text-4xl text-lime-200 mb-4" />
                <h2 className="text-4xl font-bold">
                  900+
                </h2>
                <p className="mt-2 text-gray-100">
                  Estudantes
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 col-span-2">
                <FaClock className="text-4xl text-lime-200 mb-4" />
                <h2 className="text-4xl font-bold">
                  Horários Flexíveis
                </h2>
                <p className="mt-2 text-gray-100">
                  Aulas presenciais e
                  online disponíveis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH & CONTROLS */}
      <section
        className="max-w-7xl mx-auto px-6 py-12"
        id="explicacoes-section"
      >
        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* SEARCH INPUT */}
            <div className="relative flex-1 w-full">
              <FaSearch className="absolute left-4 top-4 text-gray-400" />
              <input
                type="text"
                placeholder="Pesquisar disciplina, explicador ou nível..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value,
                  )
                }
                className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white rounded-xl p-4 pl-12 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* BOTÃO NOVA EXPLICAÇÃO */}
            <button
              onClick={() =>
                setShowExpModal(true)
              }
              className="flex items-center gap-3 bg-gradient-to-r from-green-700 to-lime-500 text-white px-6 py-4 rounded-xl font-semibold hover:scale-105 transition whitespace-nowrap"
            >
              <BsPlusLg />
              Add Explicação
            </button>

            {/* BOTÃO RESUMOS */}
            <button
              onClick={() =>
                setShowResumoModal(true)
              }
              className="flex items-center gap-3 border border-green-600 text-green-700 dark:text-white dark:border-green-500 px-6 py-4 rounded-xl font-semibold hover:bg-green-700 hover:text-white transition whitespace-nowrap"
            >
              <FaFileAlt />
              Submeter Resumo
            </button>
          </div>
        </div>
      </section>

      {/* EXPLICAÇÕES */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex items-center gap-3 mb-10">
          <FaChalkboardTeacher className="text-green-700 text-3xl" />
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white">
            Áreas Disponíveis
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredExplicacoes.map(
            (exp) => (
              <div
                key={exp.id}
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-7 hover:-translate-y-2 hover:shadow-2xl transition duration-300 border border-gray-100 dark:border-gray-700 h-full flex flex-col"
              >
                {exp.imagem && (
                  <img
                    src={toMediaUrl(
                      exp.imagem,
                    )}
                    alt={
                      exp.titulo ||
                      exp.disciplina
                    }
                    className="w-full aspect-video object-cover rounded-2xl mb-5"
                  />
                )}
                <div className="flex-1">
                <div className="flex justify-between items-start">
                  <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold">
                    {exp.nivel}
                  </span>

                  <span
                    className={`px-4 py-1 rounded-full text-sm font-bold ${
                      exp.vagas <= 5
                        ? "bg-red-100 text-red-700"
                        : "bg-lime-100 text-lime-700"
                    }`}
                  >
                    {exp.vagas} vagas
                  </span>
                </div>

                <h3 className="text-3xl font-bold mt-6 text-gray-800 dark:text-white">
                  {exp.disciplina}
                </h3>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                    <FaChalkboardTeacher className="text-green-700" />
                    <span>
                      {exp.explicador}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                    <FaClock className="text-green-700" />
                    <span>
                      {exp.horario}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                  📍
                  <span>
                    {
                      exp.localizacao
                        ?.municipio
                    }
                    ,{" "}
                    {
                      exp.localizacao
                        ?.provincia
                    }
                  </span>
                </div>
                </div>

                <button
                  onClick={() =>
                    handleReservarVaga(
                      exp.id,
                      exp.vagas,
                    )
                  }
                  className="mt-auto w-full bg-gradient-to-r from-green-700 to-lime-500 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition shadow-md text-sm"
                >
                  Reservar Vaga
                </button>
              </div>
            ),
          )}
        </div>
      </section>

      {/* RESUMOS E TESTES */}
      <section
        className="bg-white dark:bg-gray-950 py-20 transition-colors duration-300 border-t border-gray-100 dark:border-gray-800"
        id="resumos-section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <FaFileAlt className="text-green-700 text-3xl" />
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white">
              Resumos & Testes Simulados
            </h2>
          </div>

          <div className="relative mb-6">
            <FaSearch className="absolute left-4 top-4 text-gray-400" />
            <input
              type="text"
              value={resumoSearch}
              onChange={(e) =>
                setResumoSearch(
                  e.target.value,
                )
              }
              placeholder="Pesquisar resumos por título, disciplina ou autor..."
              className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white rounded-xl p-4 pl-12 outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resumos
              .filter((resumo) => {
                if (
                  !resumoSearch
                )
                  return true;
                const text = [
                  resumo.titulo,
                  resumo.disciplina,
                  resumo.autor,
                ]
                  .filter(Boolean)
                  .join(" ")
                  .toLowerCase();
                return text.includes(
                  resumoSearch.toLowerCase(),
                );
              })
              .map((resumo) => (
              <div
                key={resumo.id}
                className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl p-7 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-300 h-full flex flex-col"
              >
                <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold">
                    {resumo.disciplina}
                  </span>

                  <span
                    className={`px-4 py-1 rounded-full text-sm font-bold ${
                      resumo.tipo ===
                      "Professor"
                        ? "bg-lime-100 text-lime-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {resumo.tipo}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mt-6 text-gray-800 dark:text-white">
                  {resumo.titulo}
                </h3>

                <div className="mt-6 space-y-3 text-sm">
                  <p className="text-gray-600 dark:text-gray-300">
                    <strong>
                      Partilhado por:
                    </strong>{" "}
                    {resumo.autor}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300">
                    <strong>
                      Ano Lectivo:
                    </strong>{" "}
                    {resumo.anoLectivo}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300">
                    <strong>
                      Ano Curricular:
                    </strong>{" "}
                    {
                      resumo.anoCurricular
                    }
                  </p>
                </div>
                </div>

                <div className="flex gap-3 mt-auto">
                  <a
                    href={
                      resumo.file_url
                        ? toMediaUrl(
                            resumo.file_url,
                          )
                        : undefined
                    }
                    target="_blank"
                    rel="noreferrer"
                    className={`flex-1 text-center py-2 rounded-lg font-semibold transition text-sm ${
                      resumo.file_url
                        ? "bg-gradient-to-r from-green-700 to-lime-500 text-white hover:opacity-90"
                        : "bg-gray-200 text-gray-500 cursor-not-allowed pointer-events-none"
                    }`}
                  >
                    Visualizar
                  </a>
                  <a
                    href={
                      resumo.file_url
                        ? toMediaUrl(
                            resumo.file_url,
                          )
                        : undefined
                    }
                    download
                    className={`w-14 flex items-center justify-center rounded-lg transition ${
                      resumo.file_url
                        ? "border border-green-600 text-green-700 dark:text-white hover:bg-green-700 hover:text-white"
                        : "border border-gray-300 text-gray-400 cursor-not-allowed pointer-events-none"
                    }`}
                  >
                    <FaDownload />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL ADICIONAR EXPLICAÇÃO */}

      {showExpModal && (
        <div
          className="
fixed
inset-0
bg-black/50
backdrop-blur-sm
flex
items-center
justify-center
p-4
z-50
"
        >
          <div
            className="
  bg-white
  dark:bg-gray-800
  w-full
  max-w-2xl
  max-h-[90vh]
  rounded-3xl
  shadow-2xl
  border
  dark:border-gray-700
  flex
  flex-col
  overflow-hidden
  "
          >
            {/* TÍTULO */}

            <div
              className="
    p-6
    border-b
    dark:border-gray-700
    "
            >
              <h2
                className="
      text-2xl
      font-bold
      text-gray-800
      dark:text-white
      "
              >
                Nova Explicação
              </h2>
            </div>

            {/* FORMULÁRIO COM SCROLL */}

            <div
              className="
    flex-1
    overflow-y-auto
    p-6
    space-y-5
    "
            >
              <div className="border border-gray-200 dark:border-gray-700 rounded-2xl p-4 space-y-3">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                  Dados da Publicação
                </h3>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={
                      expForm.published
                    }
                    onChange={(e) =>
                      setExpForm({
                        ...expForm,
                        published:
                          e.target
                            .checked,
                      })
                    }
                  />
                  Publicar imediatamente
                </label>
                <input
                  placeholder="Título da publicação *"
                  value={expForm.titulo}
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,
                      titulo:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:text-white"
                />
                <textarea
                  placeholder="Descrição da publicação"
                  value={
                    expForm.descricao
                  }
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,
                      descricao:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:text-white min-h-24"
                />
                <select
                  value={
                    expForm.categoria
                  }
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,
                      categoria:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:text-white"
                >
                  <option value="">
                    Categoria
                  </option>
                  {categorias.map(
                    (categoria) => (
                      <option
                        key={
                          categoria.id
                        }
                        value={
                          categoria.id
                        }
                      >
                        {categoria.name}
                      </option>
                    ),
                  )}
                </select>
                {expImageFile && (
                  <p className="text-sm text-green-600">
                    Ficheiro:{" "}
                    {expImageFile.name}
                  </p>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setExpImageFile(
                      e.target
                        .files[0] ||
                        null,
                    )
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:text-white"
                />
              </div>

              {/* DISCIPLINA */}

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Disciplina *
                </label>

                <input
                  placeholder="Ex: Física Geral"
                  value={
                    expForm.disciplina
                  }
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,
                      disciplina:
                        e.target.value,
                    })
                  }
                  className="
          w-full
          p-3
          border
          rounded-xl
          dark:bg-gray-900
          dark:text-white
          "
                />
              </div>

              {/* EXPLICADOR */}

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Explicador *
                </label>

                <input
                  placeholder="Ex: João Silva"
                  value={
                    expForm.explicador
                  }
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,
                      explicador:
                        e.target.value,
                    })
                  }
                  className="
          w-full
          p-3
          border
          rounded-xl
          dark:bg-gray-900
          dark:text-white
          "
                />
              </div>

              {/* HORÁRIO */}

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Horário *
                </label>

                <input
                  placeholder="Ex: Segunda 10h"
                  value={
                    expForm.horario
                  }
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,
                      horario:
                        e.target.value,
                    })
                  }
                  className="
          w-full
          p-3
          border
          rounded-xl
          dark:bg-gray-900
          dark:text-white
          "
                />
              </div>

              {/* VAGAS */}

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Nº de vagas *
                </label>

                <input
                  type="number"
                  value={expForm.vagas}
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,
                      vagas:
                        e.target.value,
                    })
                  }
                  className="
          w-full
          p-3
          border
          rounded-xl
          dark:bg-gray-900
          dark:text-white
          "
                />
              </div>

              {/* NÍVEL */}

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Nível Curricular *
                </label>

                <select
                  value={expForm.nivel}
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,
                      nivel:
                        e.target.value,
                    })
                  }
                  className="
        w-full
        p-3
        border
        rounded-xl
        dark:bg-gray-900
        dark:text-white
        "
                >
                  <option>
                    1º Ano
                  </option>

                  <option>
                    2º Ano
                  </option>

                  <option>
                    3º Ano
                  </option>

                  <option>
                    4º Ano
                  </option>

                  <option>
                    5º Ano
                  </option>

                  <option>
                    Ensino Médio
                  </option>

                  <option>Outro</option>
                </select>
              </div>

              {/* PROVÍNCIA */}

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Província *
                </label>

                <select
                  value={
                    expForm.provincia
                  }
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,

                      provincia:
                        e.target.value,

                      municipio: "",
                    })
                  }
                  className="
      w-full
      p-3
      border
      rounded-xl
      dark:bg-gray-900
      dark:text-white
      "
                >
                  <option value="">
                    Seleccionar
                  </option>

                  {Object.keys(
                    provincias,
                  ).map((provincia) => (
                    <option
                      key={provincia}
                      value={provincia}
                    >
                      {provincia}
                    </option>
                  ))}
                </select>
              </div>

              {/* NOVA PROVINCIA */}

              <div className="flex gap-2">
                <input
                  placeholder="Nova província"
                  className="flex-1 p-3 border rounded-xl"
                  onChange={(e) =>
                    setNovaProvincia(
                      e.target.value,
                    )
                  }
                />

                <button
                  type="button"
                  onClick={() => {
                    if (novaProvincia) {
                      setProvincias({
                        ...provincias,

                        [novaProvincia]:
                          [],
                      });

                      setNovaProvincia(
                        "",
                      );
                    }
                  }}
                  className="
      bg-green-600
      text-white
      px-4
      rounded-xl
      "
                >
                  +
                </button>
              </div>

              {/* MUNICÍPIO */}

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Município *
                </label>

                <select
                  value={
                    expForm.municipio
                  }
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,

                      municipio:
                        e.target.value,
                    })
                  }
                  className="
      w-full
      p-3
      border
      rounded-xl
      dark:bg-gray-900
      dark:text-white
      "
                >
                  <option value="">
                    Selecionar
                  </option>

                  {provincias[
                    expForm.provincia
                  ]?.map(
                    (municipio) => (
                      <option
                        key={municipio}
                        value={
                          municipio
                        }
                      >
                        {municipio}
                      </option>
                    ),
                  )}
                </select>
              </div>

              {/* NOVO MUNICIPIO */}

              <div className="flex gap-2">
                <input
                  placeholder="Novo município"
                  className="flex-1 p-3 border rounded-xl"
                  onChange={(e) =>
                    setNovoMunicipio(
                      e.target.value,
                    )
                  }
                />

                <button
                  type="button"
                  onClick={() => {
                    if (
                      novoMunicipio &&
                      expForm.provincia
                    ) {
                      setProvincias({
                        ...provincias,

                        [expForm.provincia]:
                          [
                            ...provincias[
                              expForm
                                .provincia
                            ],

                            novoMunicipio,
                          ],
                      });

                      setNovoMunicipio(
                        "",
                      );
                    }
                  }}
                  className="
      bg-green-600
      text-white
      px-4
      rounded-xl
      "
                >
                  +
                </button>
              </div>

              {/* ENDEREÇO */}

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Endereço *
                </label>

                <input
                  placeholder="Rua, bairro..."
                  value={
                    expForm.endereco
                  }
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,

                      endereco:
                        e.target.value,
                    })
                  }
                  className="
      w-full
      p-3
      border
      rounded-xl
      dark:bg-gray-900
      dark:text-white
      "
                />
              </div>

              {/* MAPA */}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Localização no mapa
                </label>

                <MapContainer
                  center={[
                    -8.8383, 13.2344,
                  ]}
                  zoom={13}
                  style={{
                    height: "250px",

                    width: "100%",
                  }}
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                  <LocationMarker
                    setExpForm={
                      setExpForm
                    }
                  />
                </MapContainer>
              </div>

              {/* LOCALIZAÇÃO AUTOMÁTICA */}

              <button
                type="button"
                onClick={
                  obterLocalizacao
                }
                className="
      w-full
      bg-blue-600
      text-white
      p-3
      rounded-xl
      "
              >
                📍 Usar localização
                atual
              </button>

              {expForm.latitude && (
                <div
                  className="
      bg-green-50
      p-3
      rounded-xl
      "
                >
                  Latitude:{" "}
                  {expForm.latitude}
                  <br />
                  Longitude:{" "}
                  {expForm.longitude}
                </div>
              )}
            </div>

            {/* BOTÕES FIXOS */}

            <div
              className="
    p-6
    border-t
    dark:border-gray-700
    flex
    flex-col
    md:flex-row
    gap-3
    "
            >
              <button
                onClick={() =>
                  setShowExpModal(false)
                }
                className="
    flex-1
    py-1.5
    border
    rounded-lg
    "
              >
                Cancelar
              </button>

              <button
                onClick={
                  handleAddExplicacao
                }
                className="
    flex-1
    py-1.5
    bg-gradient-to-r
    from-green-700
    to-lime-500
    text-white
    rounded-lg
    "
              >
                Publicar
              </button>
            </div>

          </div>
        </div>
      )}

      {/* MODAL ADICIONAR EXPLICAÇÃO
      {showExpModal && (
        // <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
           <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-3xl p-8 shadow-2xl border dark:border-gray-700"> *
           <div className="bg-white dark:bg-gray-800 w-ful max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl border dark:border-gray-700 flex flex-col">
             <div className="p-6 border-b dark:border-gray-700">
                <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
                  Nova Explicação
                </h2>
              </div>

            <div className="space-y-4">
            <div className="overflow-y-auto p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Disciplina *
                </label>
                <input
                  placeholder="Ex: Física Geral"
                  value={expForm.disciplina}
                  onChange={(e) => setExpForm({ ...expForm, disciplina: e.target.value })}
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Explicador *
                </label>
                <input
                  placeholder="Ex: Dr. Marta Silva"
                  value={expForm.explicador}
                  onChange={(e) => setExpForm({ ...expForm, explicador: e.target.value })}
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Horário *
                </label>
                <input
                  placeholder="Ex: Seg - Qua | 10h às 12h"
                  value={expForm.horario}
                  onChange={(e) => setExpForm({ ...expForm, horario: e.target.value })}
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Nº de Vagas *
                </label>
                <input
                  type="number"
                  placeholder="Ex: 8"
                  value={expForm.vagas}
                  onChange={(e) => setExpForm({ ...expForm, vagas: e.target.value })}
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Nível Curricular *
                </label>
                <select
                  value={expForm.nivel}
                  onChange={(e) => setExpForm({ ...expForm, nivel: e.target.value })}
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                >
                  <option>1º Ano</option>
                  <option>2º Ano</option>
                  <option>3º Ano</option>
                  <option>4º Ano</option>
                  <option>5º Ano</option>
                  <option>Ensino Médio</option>
                  <option>Outro
                    {expForm.nivel === "Outro" && (
                    <input
                      placeholder="Digite o nível"
                      onChange={(e)=>
                        setExpForm({
                          ...expForm,
                          nivel:e.target.value
                        })
                      }
                      className="w-full p-3 border rounded-xl"
                    />
                  )}
                  </option>
                </select>
                <select
                    value={expForm.nivel}
                    onChange={(e)=>setExpForm({
                      ...expForm,
                      nivel:e.target.value
                    })}
                    className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                    >

                    <option>1º Ano</option>
                    <option>2º Ano</option>
                    <option>3º Ano</option>
                    <option>4º Ano</option>
                    <option>5º Ano</option>
                    <option>Ensino Médio</option>
                    <option>Outro</option>

                    </select>


                    {expForm.nivel === "Outro" && (

                    <input
                    placeholder="Digite o nível"
                    value={expForm.nivel}
                    onChange={(e)=>
                      setExpForm({
                        ...expForm,
                        nivel:e.target.value
                      })
                    }
                    className="w-full mt-3 p-3 border rounded-xl"
                    />

                    )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">
                Província *
              </label>

              <select
                value={expForm.provincia}
                onChange={(e) =>
                  setExpForm({
                    ...expForm,
                    provincia: e.target.value,
                    municipio: ""
                  })
                }
                className="w-full p-3 border rounded-xl dark:bg-gray-900"
              >
                <option value="">Selecione</option>

                {Object.keys(provincias).map((provincia) => (
                  <option
                    key={provincia}
                    value={provincia}
                  >
                    {provincia}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">
                Município *
              </label>

              <select
                value={expForm.municipio}
                onChange={(e) =>
                  setExpForm({
                    ...expForm,
                    municipio: e.target.value
                  })
                }
                className="w-full p-3 border rounded-xl dark:bg-gray-900"
              >
                <option value="">Selecione</option>

                {provincias[expForm.provincia]?.map((municipio) => (
                  <option
                    key={municipio}
                    value={municipio}
                  >
                    {municipio}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">
                Endereço *
              </label>

              <input
                value={expForm.endereco}
                onChange={(e) =>
                  setExpForm({
                    ...expForm,
                    endereco: e.target.value
                  })
                }
                placeholder="Rua, Bairro..."
                className="w-full p-3 border rounded-xl dark:bg-gray-900"
              />
            </div>
            <div className="mt-4">

            <MapContainer
                center={[-8.8383,13.2344]}
                zoom={13}
                style={{
                  height:"300px",
                  width:"100%"
                }}
              >

              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <LocationMarker
                expForm={expForm}
                setExpForm={setExpForm}
              />

            </MapContainer>

          </div>
                <button
                  type="button"
                  onClick={obterLocalizacao}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl"
                >
                  📍 Usar Localização Atual
                </button>
                {expForm.latitude && (
                    <div className="bg-green-50 p-3 rounded-xl">

                      <p>
                        Latitude: {expForm.latitude}
                      </p>

                      <p>
                        Longitude: {expForm.longitude}
                      </p>

                    </div>
                  )}
                              <div className="flex gap-4 mt-8">
                          <div className="p-6 border-t dark:border-gray-700 flex flex-col md:flex-row gap-4
      ">
              <button
                onClick={() => setShowExpModal(false)}
                className="flex-1 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={handleAddExplicacao}
                className="flex-1 py-3 bg-gradient-to-r from-green-700 to-lime-500 text-white rounded-xl hover:opacity-95 transition font-semibold"
              >
                Publicar
              </button>
            </div>
          </div>
        </div>
      )} */}

      {/* MODAL ADICIONAR RESUMO */}
      {showResumoModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-3xl p-8 shadow-2xl border dark:border-gray-700">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
              Submeter Resumo / Simulado
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Título do Documento *
                </label>
                <input
                  placeholder="Ex: Álgebra Linear Resolvida"
                  value={
                    resumoForm.titulo
                  }
                  onChange={(e) =>
                    setResumoForm({
                      ...resumoForm,
                      titulo:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Disciplina *
                </label>
                <input
                  placeholder="Ex: Álgebra Linear"
                  value={
                    resumoForm.disciplina
                  }
                  onChange={(e) =>
                    setResumoForm({
                      ...resumoForm,
                      disciplina:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Autor *
                </label>
                <input
                  placeholder="Ex: João Silva ou Prof. Santos"
                  value={
                    resumoForm.autor
                  }
                  onChange={(e) =>
                    setResumoForm({
                      ...resumoForm,
                      autor:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Ano Curricular *
                </label>
                <select
                  value={
                    resumoForm.anoCurricular
                  }
                  onChange={(e) =>
                    setResumoForm({
                      ...resumoForm,
                      anoCurricular:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                >
                  <option>
                    1º Ano
                  </option>
                  <option>
                    2º Ano
                  </option>
                  <option>
                    3º Ano
                  </option>
                  <option>
                    4º Ano
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Partilhado por (Tipo)
                  *
                </label>
                <select
                  value={
                    resumoForm.tipo
                  }
                  onChange={(e) =>
                    setResumoForm({
                      ...resumoForm,
                      tipo: e.target
                        .value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                >
                  <option>
                    Estudante
                  </option>
                  <option>
                    Professor
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Documento (PDF)
                </label>
                {resumoFile && (
                  <p className="text-sm text-green-600 mb-1">
                    Ficheiro:{" "}
                    {resumoFile.name}
                  </p>
                )}
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) =>
                    setResumoFile(
                      e.target
                        .files[0] ||
                        null,
                    )
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() =>
                  setShowResumoModal(
                    false,
                  )
                }
                className="flex-1 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={
                  handleAddResumo
                }
                className="flex-1 py-1.5 bg-gradient-to-r from-green-700 to-lime-500 text-white rounded-lg hover:opacity-95 transition font-semibold"
              >
                Submeter
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
export default ExplicacoesPage;
