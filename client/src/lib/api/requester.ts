import type { User } from "../types/business";

export async function registerUser(newUser: User) {
    const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(newUser),
    })

    if (!response.ok)
        throw new Error('Erreur lors de la requête.')

    if (response.status === 201) {
        console.log('Inscription réussie');
    }

    const data = await response.json();
    console.log(data())

}   