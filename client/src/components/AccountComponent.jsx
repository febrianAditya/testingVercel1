import { useEffect, useState } from "react";

export function AccountComponent() {
  const [name, setName] = useState("");
  const [accountNumber, setAccountNumber] = useState("")

  useEffect(() => {
    fetch("/api/profile")
        .then(
            (response) => response.json()
        )
        .then(
            (data) => {
                setName(data.name)
                console.log(data, "===> INI YANG PERTAMA")
            }
        )
        .catch(err => {
            console.log(err)
        })


    fetch("/api/account")
        .then(
            (response) => response.json()
        )
        .then(
            (data) => {
                setAccountNumber(data.accountNumber)
                console.log(data, "===> INI YANG KEDUA")
            }

        )
        .catch(err => {
            console.log(err)
        })
  }, []);

    return (
        <>
            <h1>This Is Account Page</h1>
            <h1>{name}</h1>
            <h1>{accountNumber}</h1>
        </>
    )
}