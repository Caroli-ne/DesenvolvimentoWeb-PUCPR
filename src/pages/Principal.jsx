import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Principal() {
  const { userData, loading } = useContext(AuthContext);

  if (loading) return <p>Carregando...</p>;
  if (!userData) return <p>Usuário não encontrado.</p>;

  return (
    <div className="container">
      <h2>Página Principal</h2>
      <p><strong>Nome:</strong> {userData.nome}</p>
      <p><strong>Sobrenome:</strong> {userData.sobrenome}</p>
      <p><strong>Data de nascimento:</strong> {userData.nascimento}</p>
    </div>
  );
}
