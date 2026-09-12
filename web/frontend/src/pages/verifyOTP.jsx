// import React, { useState } from 'react'
// import { useLocation, useNavigate } from 'react-router-dom'

// function VerifyOTP() {

//     const [code, setCode] = useState("")
//     const location = useLocation()
//     const navigate = useNavigate()

//     const userId = location.state?.userId

//     const handleVerify = async () => {
//         if (!userId) {
//         return (
//             <div className="h-screen flex items-center justify-center">
//             <p>Erro: sessão inválida. Volte ao login.</p>
//             </div>
//         );
//         }

//         const response = await fetch(
//             "http://127.0.0.1:8000/api/v1/verify-otp/",
//             {
//                 method: "POST",
//                 headers:{
//                     "Content-Type":"application/json"
//                 },
//                 body: JSON.stringify({
//                     user_id: userId,
//                     code
//                 })
//             }
//         )

//         const data = await response.json()

//         if(response.ok){

//             localStorage.setItem("token", data.token)

//             navigate("/dashboard")
//         }
//         else{
//             alert("Código inválido")
//         }
//     }

//     return (
//         <div className='h-screen flex items-center justify-center'>
//             <div className='bg-white p-8 rounded-2xl shadow-xl w-96'>

//                 <h1 className='text-2xl font-bold mb-4'>
//                     Verificação OTP
//                 </h1>

//                 <input
//                     type='text'
//                     placeholder='Digite o código'
//                     value={code}
//                     onChange={(e)=> setCode(e.target.value)}
//                     className='w-full border p-3 rounded-xl'
//                 />

//                 <button
//                     onClick={handleVerify}
//                     className='w-full mt-4 bg-green-600 text-white p-3 rounded-xl'
//                 >
//                     Verificar
//                 </button>

//             </div>
//         </div>
//     )
// }

// export default VerifyOTP

import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function VerifyOTP() {

    const [code, setCode] = useState("")
    const location = useLocation()
    const navigate = useNavigate()

    const userId = location.state?.userId

    if (!userId) {
        return (
            <div className='h-screen flex items-center justify-center'>
                <p>Erro: sessão inválida. Volte ao login.</p>
            </div>
        )
    }

    const handleVerify = async () => {

        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/verify-otp/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    user_id: userId,
                    code
                })
            }
        )

        const data = await response.json()

        if (response.ok) {
            localStorage.setItem("token", data.access)
            localStorage.setItem("role", data.role)
            if (data.licenca) {
                localStorage.setItem("licenca", JSON.stringify(data.licenca))
            }
            if (data.role === "admin") {
                navigate("/dashboard")
            } else {
                navigate("/landingPageP")
            }
        } else {
            alert(data.error || "Código inválido")
        }
    }

    return (
        <div className='h-screen flex items-center justify-center'>
            <div className='bg-white p-8 rounded-2xl shadow-xl w-96'>

                <h1 className='text-2xl font-bold mb-4'>
                    Verificação OTP
                </h1>

                <input
                    type='text'
                    placeholder='Digite o código'
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className='w-full border p-3 rounded-xl'
                />

                <button
                    onClick={handleVerify}
                    className='w-full mt-4 bg-green-600 text-white p-3 rounded-xl'
                >
                    Verificar
                </button>

            </div>
        </div>
    )
}

export default VerifyOTP