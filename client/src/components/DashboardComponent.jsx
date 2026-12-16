import { useState } from "react";
const APP_NAME = import.meta.env.VITE_APP_NAME

export function DashboardComponent() {
    const [message, setMessage] = useState("");
    const [name, setName] = useState("")

    return(
        <>
            <h1>This is Dashboard Aplikasi {APP_NAME}</h1>

            <input 
                type="text" 
                aria-label="name-user" 
                value={name}
                onChange={(e) => setName(e.target.value)}/>

            <button onClick={() => setMessage("Data berhasil dimuat")}>
                Load Data
            </button>

            { 
                message && 
                <p>{message}</p>
            }

            {
                name &&
                <p>{name}</p>
            }



        </>
    )
}