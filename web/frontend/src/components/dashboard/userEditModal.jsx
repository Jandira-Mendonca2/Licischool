import React, {
  useEffect,
  useMemo,
  useState,
} from "react";
import { getSchools } from "../../services/schoolService";
import { updateUser } from "../../services/userService";
import { toMediaUrl } from "../../utils/media";

const OTHER_SCHOOL_VALUE =
  "__other_school__";

function buildInitialForm(user) {
  return {
    username: user?.username || "",
    email: user?.email || "",
    telefone: user?.telefone || "",
    curso: user?.curso || "",
    descricao: user?.descricao || "",
    schoolChoice:
      user?.school_nome || "",
    schoolCustom: "",
    studentNumber:
      user?.studentNumber || "",
    workerNumber:
      user?.workerNumber || "",
    is_tutor: Boolean(user?.is_tutor),
    anoTutoria: user?.anoTutoria ?? "",
    password: "",
  };
}

function UserEditModal({
  isOpen,
  user,
  onClose,
  onSaved,
}) {
  const [form, setForm] = useState(
    buildInitialForm(user),
  );
  const [fotoFile, setFotoFile] =
    useState(null);
  const [removeFoto, setRemoveFoto] =
    useState(false);
  const [schools, setSchools] =
    useState([]);
  const [saving, setSaving] =
    useState(false);
  const [
    loadingSchools,
    setLoadingSchools,
  ] = useState(false);
  const [error, setError] =
    useState("");

  useEffect(() => {
    if (!isOpen || !user) return;

    setForm(buildInitialForm(user));
    setFotoFile(null);
    setRemoveFoto(false);
    setError("");
  }, [isOpen, user]);

  useEffect(() => {
    if (!isOpen) return;

    async function loadSchools() {
      try {
        setLoadingSchools(true);
        const res = await getSchools();
        const data =
          res.data.results ||
          res.data ||
          [];
        setSchools(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingSchools(false);
      }
    }

    loadSchools();
  }, [isOpen]);

  const isTeacher =
    user?.role === "teacher" ||
    user?.role === "tutor";

  const schoolOptions = useMemo(() => {
    const names = new Set();
    const list = [];

    schools.forEach((school) => {
      const nome = school?.nome?.trim();
      if (!nome) return;
      const key = nome.toLowerCase();
      if (names.has(key)) return;
      names.add(key);
      list.push(nome);
    });

    const currentSchool =
      user?.school_nome?.trim();
    if (currentSchool) {
      const key =
        currentSchool.toLowerCase();
      if (!names.has(key)) {
        list.unshift(currentSchool);
      }
    }

    return list.sort((a, b) =>
      a.localeCompare(b),
    );
  }, [schools, user]);

  if (!isOpen || !user) return null;

  function setField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit() {
    try {
      setSaving(true);
      setError("");

      const schoolValue =
        form.schoolChoice ===
        OTHER_SCHOOL_VALUE
          ? form.schoolCustom.trim()
          : form.schoolChoice;

      const payload = {
        username: form.username.trim(),
        email: form.email.trim(),
        telefone: form.telefone.trim(),
        curso: form.curso.trim(),
        descricao:
          form.descricao.trim(),
        school: schoolValue || "",
        studentNumber:
          form.studentNumber.trim(),
        workerNumber:
          form.workerNumber.trim(),
      };

      if (isTeacher) {
        payload.is_tutor = Boolean(
          form.is_tutor,
        );
        payload.anoTutoria =
          form.is_tutor &&
          form.anoTutoria !== ""
            ? Number(form.anoTutoria)
            : null;
      }

      if (form.password.trim()) {
        payload.password =
          form.password;
      }

      if (removeFoto) {
        payload.remove_foto_perfil = true;
      }

      if (fotoFile) {
        const formData = new FormData();
        Object.entries(payload).forEach(
          ([key, value]) => {
            if (
              value === undefined ||
              value === null
            )
              return;
            formData.append(key, value);
          },
        );
        formData.append(
          "foto_perfil",
          fotoFile,
        );
        await updateUser(
          user.id,
          formData,
        );
      } else {
        await updateUser(
          user.id,
          payload,
        );
      }

      await onSaved?.();
    } catch (err) {
      console.error(err);
      const apiError =
        err?.response?.data;
      if (
        typeof apiError === "string"
      ) {
        setError(apiError);
      } else if (
        apiError &&
        typeof apiError === "object"
      ) {
        const firstError =
          Object.values(apiError)[0];
        setError(
          Array.isArray(firstError)
            ? firstError[0]
            : "Erro ao actualizar utilizador.",
        );
      } else {
        setError(
          "Erro ao actualizar utilizador.",
        );
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-700 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
          Actualizar utilizador
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          Função:{" "}
          {user.role === "student"
            ? "Estudante"
            : user.role === "teacher"
              ? "Professor"
              : user.role === "admin"
                ? "Administrador"
                : user.role}
        </p>

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2 flex items-center gap-4 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
            {user.foto_perfil &&
            !removeFoto ? (
              <img
                src={toMediaUrl(
                  user.foto_perfil,
                )}
                alt={user.username}
                className="w-20 h-20 rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
              />
            ) : (
              <div className="w-20 h-20 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 text-xs text-center px-2">
                Sem foto
              </div>
            )}

            <div className="flex-1 space-y-2">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Foto de perfil
              </p>
              {fotoFile && (
                <p className="text-sm text-green-600">
                  Novo ficheiro:{" "}
                  {fotoFile.name}
                </p>
              )}
              {removeFoto &&
                !fotoFile && (
                  <p className="text-sm text-amber-600">
                    A foto actual será
                    removida ao guardar.
                  </p>
                )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file =
                    e.target
                      .files?.[0] ||
                    null;
                  setFotoFile(file);
                  if (file) {
                    setRemoveFoto(
                      false,
                    );
                  }
                }}
                className="w-full p-3 border rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              />
              {user.foto_perfil && (
                <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={removeFoto}
                    onChange={(e) => {
                      setRemoveFoto(
                        e.target
                          .checked,
                      );
                      if (
                        e.target.checked
                      ) {
                        setFotoFile(
                          null,
                        );
                      }
                    }}
                  />
                  Remover foto actual
                </label>
              )}
            </div>
          </div>

          <input
            value={form.username}
            onChange={(e) =>
              setField(
                "username",
                e.target.value,
              )
            }
            placeholder="Nome do utilizador"
            className="w-full p-3 border rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-white"
          />

          <input
            type="email"
            value={form.email}
            onChange={(e) =>
              setField(
                "email",
                e.target.value,
              )
            }
            placeholder="Email"
            className="w-full p-3 border rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-white"
          />

          <input
            value={form.telefone}
            onChange={(e) =>
              setField(
                "telefone",
                e.target.value,
              )
            }
            placeholder="Contacto / telefone"
            className="w-full p-3 border rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-white"
          />

          <input
            value={form.curso}
            onChange={(e) =>
              setField(
                "curso",
                e.target.value,
              )
            }
            placeholder="Curso ou área"
            className="w-full p-3 border rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-white"
          />

          {user.role === "student" ? (
            <input
              value={form.studentNumber}
              onChange={(e) =>
                setField(
                  "studentNumber",
                  e.target.value,
                )
              }
              placeholder="Número de estudante"
              className="w-full p-3 border rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-white"
            />
          ) : (
            <input
              value={form.workerNumber}
              onChange={(e) =>
                setField(
                  "workerNumber",
                  e.target.value,
                )
              }
              placeholder="Número de funcionário"
              className="w-full p-3 border rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-white"
            />
          )}

          <div>
            <select
              value={form.schoolChoice}
              onChange={(e) =>
                setField(
                  "schoolChoice",
                  e.target.value,
                )
              }
              className="w-full p-3 border rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-white"
            >
              <option value="">
                Sem escola
              </option>
              {schoolOptions.map(
                (schoolName) => (
                  <option
                    key={schoolName}
                    value={schoolName}
                  >
                    {schoolName}
                  </option>
                ),
              )}
              <option
                value={
                  OTHER_SCHOOL_VALUE
                }
              >
                Outra escola
              </option>
            </select>
            {loadingSchools && (
              <p className="text-xs text-slate-500 mt-2">
                A carregar escolas...
              </p>
            )}
          </div>

          {form.schoolChoice ===
            OTHER_SCHOOL_VALUE && (
            <input
              value={form.schoolCustom}
              onChange={(e) =>
                setField(
                  "schoolCustom",
                  e.target.value,
                )
              }
              placeholder="Nome da nova escola"
              className="w-full p-3 border rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-white"
            />
          )}

          {isTeacher && (
            <div className="md:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 space-y-4">
              <label className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={
                    form.is_tutor
                  }
                  onChange={(e) =>
                    setField(
                      "is_tutor",
                      e.target.checked,
                    )
                  }
                />
                É tutor
              </label>

              <input
                type="number"
                min="1"
                value={form.anoTutoria}
                onChange={(e) =>
                  setField(
                    "anoTutoria",
                    e.target.value,
                  )
                }
                placeholder="Ano de tutoria"
                disabled={
                  !form.is_tutor
                }
                className="w-full p-3 border rounded-xl disabled:opacity-60 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              />
            </div>
          )}

          <input
            type="password"
            value={form.password}
            onChange={(e) =>
              setField(
                "password",
                e.target.value,
              )
            }
            placeholder="Nova palavra-passe (opcional)"
            className="w-full p-3 border rounded-xl md:col-span-2 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
          />

          <textarea
            value={form.descricao}
            onChange={(e) =>
              setField(
                "descricao",
                e.target.value,
              )
            }
            placeholder="Descrição adicional"
            className="w-full p-3 border rounded-xl min-h-28 md:col-span-2 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
          />
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition font-semibold"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl hover:opacity-95 transition font-semibold disabled:opacity-60"
          >
            {saving
              ? "A actualizar..."
              : "Guardar alteração"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserEditModal;
