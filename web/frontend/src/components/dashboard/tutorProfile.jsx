import { useEffect, useState } from "react"
import api from "../../services/api"

function TutorProfile() {
    const [tutor, setTutor] = useState(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [form, setForm] = useState({ nome: "", area: "" })
    const [mensagem, setMensagem] = useState("")

    useEffect(() => {
        api.get("tutor/perfil/")
            .then(res => {
                setTutor(res.data)
                setForm({ nome: res.data.nome || "", area: res.data.area || "" })
            })
            .catch(err => console.error("Erro ao carregar perfil:", err))
            .finally(() => setLoading(false))
    }, [])

    function handleSave(e) {
        e.preventDefault()
        setSaving(true)
        setMensagem("")
        api.patch("tutor/perfil/", form)
            .then(res => {
                setTutor(res.data)
                setMensagem("Perfil atualizado com sucesso!")
            })
            .catch(err => {
                console.error("Erro ao salvar:", err)
                setMensagem("Erro ao salvar. Tente novamente.")
            })
            .finally(() => setSaving(false))
    }

    if (loading) {
        return <p className="text-slate-500">Carregando perfil...</p>
    }

    if (!tutor) {
        return (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
                <p className="text-slate-500">Perfil de tutor não encontrado. Contacte o administrador.</p>
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Meu Perfil de Tutor</h2>
                <p className="text-slate-500 dark:text-slate-400">Os dados atualizados serão refletidos na página de tutoria.</p>
            </div>

            <form onSubmit={handleSave} className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 space-y-4">
                <div>
                    <label className="block text-sm mb-1">Nome</label>
                    <input
                        type="text"
                        value={form.nome}
                        onChange={(e) => setForm({ ...form, nome: e.target.value })}
                        className="w-full border rounded-lg px-4 py-2 text-sm"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm mb-1">Área</label>
                    <input
                        type="text"
                        value={form.area}
                        onChange={(e) => setForm({ ...form, area: e.target.value })}
                        placeholder="Ex: Matemática, Física, Programação"
                        className="w-full border rounded-lg px-4 py-2 text-sm"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm mb-1">Alunos atuais</label>
                    <input
                        type="number"
                        value={tutor.alunos}
                        disabled
                        className="w-full border rounded-lg px-4 py-2 text-sm bg-slate-50 text-slate-500"
                    />
                    <p className="text-xs text-slate-400 mt-1">Este valor é atualizado automaticamente quando alunos solicitam tutoria.</p>
                </div>

                {mensagem && (
                    <p className={`text-sm ${mensagem.includes("sucesso") ? "text-green-600" : "text-red-600"}`}>
                        {mensagem}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={saving}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition text-sm disabled:opacity-60"
                >
                    {saving ? "A salvar..." : "Salvar Alterações"}
                </button>
            </form>
        </div>
    )
}

export default TutorProfile
