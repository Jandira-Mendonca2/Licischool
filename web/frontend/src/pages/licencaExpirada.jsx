import { useNavigate } from "react-router-dom"

function LicencaExpirada() {
    const navigate = useNavigate()
    const licenca = JSON.parse(localStorage.getItem("licenca") || "{}")

    return (
        <div className="h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl w-full max-w-md mx-4 text-center">
                <div className="text-6xl mb-4">&#128274;</div>
                <h1 className="text-2xl font-bold mb-2 text-slate-800 dark:text-white">
                    Licença Expirada
                </h1>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                    A licença da sua instituição expirou ou está inativa.
                </p>
                {licenca.instituicao && (
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                        Instituição: <strong>{licenca.instituicao}</strong>
                    </p>
                )}
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                    Contacte a administração da instituição para renovar a licença.
                </p>
                <button
                    onClick={() => {
                        localStorage.removeItem("token")
                        localStorage.removeItem("licenca")
                        navigate("/")
                    }}
                    className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition-colors"
                >
                    Voltar ao Login
                </button>
            </div>
        </div>
    )
}

export default LicencaExpirada
