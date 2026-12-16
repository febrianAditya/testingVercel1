import { useEffect, useState } from "react";

export function AccountComponent() {
  const [name, setName] = useState("");

  useEffect(() => {
    fetch("/api/profile")
        .then(
            (response) => response.json()
        )
        .then(
            (data) => setName(data.name)
        )
        .catch(err => {
            console.log(err)
        })
  }, []);

  return <h1>{name}</h1>;
}