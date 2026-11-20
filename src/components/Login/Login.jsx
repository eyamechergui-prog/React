
import { useState } from "react";
import styles from "../Login/Login.module.css";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    let newErreur = {};

    // Validation de l'email
    if (!email.trim()) {
      newErreur.email = "Veuillez introduire votre email";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErreur.email = "Adresse email invalide";
    }

    // Validation du mot de passe
    if (!password.trim()) {
      newErreur.password = "Veuillez introduire votre password";
    } else if (password.length < 8) {
      newErreur.password =
        "Le mot de passe doit contenir au moins 8 caractères";
    } else if (!/[A-Z]/.test(password)) {
      newErreur.password =
        "Le mot de passe doit contenir au moins une lettre majuscule";
    } else if (!/[0-9]/.test(password)) {
      newErreur.password =
        "Le mot de passe doit contenir au moins un chiffre";
    } else if (!/[^a-zA-Z0-9]/.test(password)) {
      newErreur.password =
        "Le mot de passe doit contenir au moins un caractère spécial";
    }

    setError(newErreur);

    if (Object.keys(newErreur).length === 0) {
      alert("Connexion valide");
      console.log("Validation réussie");
    }
  }

  return (
    <div>
      <h2>Connexion</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Choisir votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {error.email && <p style={{ color: "red" }}>{error.email}</p>}
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Choisir votre mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error.password && (
            <p style={{ color: "red" }}>{error.password}</p>
          )}
        </div>

        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}

export default Login;
