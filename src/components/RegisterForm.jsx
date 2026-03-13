import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "./Input";
import Button from "./Button";
import logo from "../assets/Etec.png";

function RegisterForm() {

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    function handleRegister() {
        alert("Usuário cadastrado");
    }

    return (
        <div className="login-box">

            <img src={logo} alt="Logo" className="logo" />

            <h2>Cadastro</h2>

            <Input
                type="text"
                placeholder="Digite seu nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />

            <Input
                type="email"
                placeholder="Digite seu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <Input
                type="password"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
            />

            <Button onClick={handleRegister}>
                Criar conta
            </Button>

            <p>
                Já tem conta? <Link to="/">Fazer login</Link>
            </p>

        </div>
    );
}

export default RegisterForm;