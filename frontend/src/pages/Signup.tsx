import { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../api/axios"
import { AuthLayout } from "../components/AuthLayout"

export default function Signup() {
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const signup = async () => {
        try {
            await api.post("/user/signup", {
                firstName,
                lastName,
                email,
                password
            })
            navigate("/signin")
        } catch (error: any) {
            alert(error.response?.data?.msg)
        }
    }



    return (
        <AuthLayout>
            <h2 className="text-2xl font-bold mb-6 text-center">Create Account</h2>

            <input className="w-full mb-3 p-2 border rounded" placeholder="First Name" onChange={e => setFirstName(e.target.value)}></input>
            <input className="w-full mb-3 p-2 border rounded" placeholder="Last Name" onChange={e => setLastName(e.target.value)}></input>
            <input className="w-full mb-3 p-2 border rounded" placeholder="Enter Your Email" onChange={e => setEmail(e.target.value)}></input>
            <input className="w-full mb-3 p-2 border rounded" placeholder="Enter Your Password" onChange={e => setPassword(e.target.value)}></input>

            <button onClick={signup} className="w-full bg-black text-white py-2 rounded hover:bg-gray-800">Signup</button>
        </AuthLayout>
    )


}