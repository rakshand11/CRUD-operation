import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { AuthLayout } from "../components/AuthLayout"
import api from "../api/axios"

export function Signin() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const signin = async () => {
        try {
            const res = await api.post("/user/signin", { email, password })
            localStorage.setItem("token", res.data.token);
            navigate("/dashboard")
        } catch (error: any) {
            alert(error.response?.data?.msg)
        }
    }


    return (
        <AuthLayout>
            <h2 className="text-2xl font-bold mb-6 text-center">Welcome Back</h2>
            <input className="w-full mb-3 p-2 border rounded" placeholder="Enter Your Email" onChange={e => setEmail(e.target.value)}></input>
            <input className="w-full mb-3 p-2 border rounded" placeholder="Enter Your Password" onChange={e => setPassword(e.target.value)}></input>
            <button onClick={signin} className="w-full bg-black text-white py-2 rounded hover:bg-gray-800">Signin</button>
        </AuthLayout>
    )
}