import { useEffect, useState } from "react"
import api from "../../services/api"

function LicencasPage() {
    const [instituicoes, setInstituicoes] = useState([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [editInstituicao, setEditInstituicao] = useState(null)
    const [formData, setFormData] = useState({
        nome: "",
        email: "",
        telefone: "",
        instituicao_id: "",
        plano: "BASICO",
        data_inicio: "",
        data_fim: "",
        ativa: true,
        dias_extender: 0,
    })

    useEffect(() => {
        carregarDados()
    }, [])

    function carregarDados() {
        setLoading(true)
        api.get("instituicoes/")
            .then(res => {
                setInstituicoes(res.data.results || res.data || [])
            })
            .catch(err => console.error("Erro ao carregar instituições:", err))
            .finally(() => setLoading(false))
    }

    function abrirModal(inst = null) {
        if (inst) {
            setEditInstituicao(inst)
            setFormData({
                nome: inst.nome || "",
                email: inst.email || "",
                telefone: inst.telefone || "",
                instituicao_id: inst.id,
                plano: inst.licenca?.plano || "BASICO",
                data_inicio: inst.licenca?.data_inicio || "",
                data_fim: inst.licenca?.data_fim || "",
                ativa: inst.licenca?.ativa !== false,
                dias_extender: 0,
            })
        } else {
            setEditInstituicao(null)
            setFormData({
                nome: "",
                email: "",
                telefone: "",
                instituicao_id: "",
                plano: "BASICO",
                data_inicio: "",
                data_fim: "",
                ativa: true,
                dias_extender: 0,
            })
        }
        setShowModal(true)
    }

    function calcularNovaData(dataAtual, dias) {
        if (!dias || dias <= 0) return dataAtual
        const d = new Date(dataAtual)
        d.setDate(d.getDate() + Number(dias))
        const y = d.getFullYear()
        const m = String(d.getMonth() + 1).padStart(2, "0")
        const day = String(d.getDate()).padStart(2, "0")
        const h = String(d.getHours()).padStart(2, "0")
        const min = String(d.getMinutes()).padStart(2, "0")
        return `${y}-${m}-${day}T${h}:${min}`
    }

    async function salvar() {
        try {
            if (editInstituicao) {
                await api.patch(`instituicoes/${editInstituicao.id}/`, {
                    nome: formData.nome,
                    email: formData.email,
                    telefone: formData.telefone,
                })

                const licencaId = editInstituicao.licenca?.id
                if (licencaId) {
                    const novaDataFim = calcularNovaData(formData.data_fim, formData.dias_extender)
                    await api.patch(`licencas/${licencaId}/`, {
                        plano: formData.plano,
                        data_inicio: formData.data_inicio,
                        data_fim: novaDataFim,
                        ativa: formData.ativa,
                    })
                }
            } else {
                const instRes = await api.post("instituicoes/", {
                    nome: formData.nome,
                    email: formData.email,
                    telefone: formData.telefone,
                })
                const novaInst = instRes.data

                await api.post("licencas/", {
                    instituicao: novaInst.id,
                    plano: formData.plano,
                    data_inicio: formData.data_inicio,
                    data_fim: formData.data_fim,
                    ativa: formData.ativa,
                })
            }
            setShowModal(false)
            carregarDados()
        } catch (err) {
            console.error("Erro ao salvar:", err)
            alert("Erro ao salvar. Verifica os dados.")
        }
    }

    function getStatusBadge(licenca) {
        if (!licenca) return <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700">Sem licença</span>
        const valida = licenca.valida !== false && licenca.ativa
        if (valida) return <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">Ativa</span>
        return <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700">Expirada</span>
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Licenças</h2>
                    <p className="text-slate-500 dark:text-slate-400">Gerir instituições e licenças</p>
                </div>
                <button
                    onClick={() => abrirModal(null)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm"
                >
                    + Nova Instituição
                </button>
            </div>

            {loading ? (
                <p className="text-slate-500">Carregando...</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700">
                        <thead>
                            <tr className="border-b border-slate-200 dark:border-slate-700">
                                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Instituição</th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Email</th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Plano</th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Início</th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Expira</th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Estado</th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {instituicoes.map((inst) => (
                                <tr key={inst.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                    <td className="p-4 text-sm text-slate-800 dark:text-slate-200">{inst.nome}</td>
                                    <td className="p-4 text-sm text-slate-600">{inst.email || "-"}</td>
                                    <td className="p-4 text-sm font-medium">{inst.licenca?.plano || "-"}</td>
                                    <td className="p-4 text-sm">{inst.licenca?.data_inicio || "-"}</td>
                                    <td className="p-4 text-sm">{inst.licenca?.data_fim || "-"}</td>
                                    <td className="p-4">{getStatusBadge(inst.licenca)}</td>
                                    <td className="p-4">
                                        <button
                                            onClick={() => abrirModal(inst)}
                                            className="text-sm text-green-600 hover:text-green-800"
                                        >
                                            Editar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {instituicoes.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="p-4 text-center text-slate-500">
                                        Nenhuma instituição encontrada
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <h3 className="text-lg font-bold mb-4 text-slate-800 dark:text-white">
                            {editInstituicao ? "Editar Instituição" : "Nova Instituição"}
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm mb-1">Nome da Instituição</label>
                                <input
                                    type="text"
                                    value={formData.nome}
                                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                                    className="w-full border rounded-lg px-4 py-2 text-sm"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm mb-1">Email</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full border rounded-lg px-4 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm mb-1">Telefone</label>
                                <input
                                    type="text"
                                    value={formData.telefone}
                                    onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                                    className="w-full border rounded-lg px-4 py-2 text-sm"
                                />
                            </div>
                            <hr className="border-slate-200" />
                            <h4 className="font-semibold text-sm">Licença</h4>
                            <div>
                                <label className="block text-sm mb-1">Plano</label>
                                <select
                                    value={formData.plano}
                                    onChange={(e) => setFormData({ ...formData, plano: e.target.value })}
                                    className="w-full border rounded-lg px-4 py-2 text-sm"
                                >
                                    <option value="BASICO">Básico</option>
                                    <option value="PREMIUM">Premium</option>
                                    <option value="ENTERPRISE">Enterprise</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm mb-1">Data de Início</label>
                                    <input
                                        type="date"
                                        value={formData.data_inicio}
                                        onChange={(e) => setFormData({ ...formData, data_inicio: e.target.value })}
                                        className="w-full border rounded-lg px-4 py-2 text-sm"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm mb-1">Expira em</label>
                                    <input
                                        type="datetime-local"
                                        value={formData.data_fim ? formData.data_fim.substring(0, 16) : ""}
                                        onChange={(e) => setFormData({ ...formData, data_fim: e.target.value })}
                                        className="w-full border rounded-lg px-4 py-2 text-sm"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="ativa"
                                    checked={formData.ativa}
                                    onChange={(e) => setFormData({ ...formData, ativa: e.target.checked })}
                                    className="rounded"
                                />
                                <label htmlFor="ativa" className="text-sm">Licença ativa</label>
                            </div>

                            {editInstituicao && (
                                <div>
                                    <label className="block text-sm mb-1">Estender licença (dias)</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            min="0"
                                            value={formData.dias_extender}
                                            onChange={(e) => setFormData({ ...formData, dias_extender: e.target.value })}
                                            placeholder="Ex: 365"
                                            className="flex-1 border rounded-lg px-4 py-2 text-sm"
                                        />
                                        {formData.dias_extender > 0 && (
                                            <div className="flex items-center text-xs text-green-600 bg-green-50 px-3 rounded-lg">
                                                +{formData.dias_extender} dias
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-xs text-slate-400 mt-1">
                                        Nova data de expiração:{" "}
                                        <strong>{calcularNovaData(formData.data_fim, formData.dias_extender)}</strong>
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-4 py-2 text-sm border rounded-lg hover:bg-slate-100"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={salvar}
                                className="px-4 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700"
                            >
                                {editInstituicao ? "Atualizar" : "Criar"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default LicencasPage
