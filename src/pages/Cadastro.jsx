import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';
import { auth, db } from '../firebase';

export default function Cadastro() {
  const [form, setForm] = useState({
    email: '',
    senha: '',
    nome: '',
    sobrenome: '',
    nascimento: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.senha);
      const uid = userCredential.user.uid;
      await setDoc(doc(db, 'usuarios', uid), {
        uid,
        nome: form.nome,
        sobrenome: form.sobrenome,
        nascimento: form.nascimento,
        email: form.email
      });
      setSuccess('Usuário cadastrado com sucesso!');
      navigate('/login');
    } catch (err) {
      setError('Erro ao cadastrar usuário: ' + err.message);
    }
  };

  return (
    <div className="container">
      <h2>Cadastro</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={handleChange} required />
        <input name="senha" type="password" placeholder="Senha" value={form.senha} onChange={handleChange} required />
        <input name="nome" type="text" placeholder="Nome" value={form.nome} onChange={handleChange} required />
        <input name="sobrenome" type="text" placeholder="Sobrenome" value={form.sobrenome} onChange={handleChange} required />
        <input name="nascimento" type="date" placeholder="Data de nascimento" value={form.nascimento} onChange={handleChange} required />
        <button type="submit">Cadastrar</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}
    </div>
  );
}
