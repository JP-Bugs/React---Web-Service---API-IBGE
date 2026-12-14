import { useState, useEffect } from "react";

function App() {
  const [estados, setEstados] = useState([]);

  useEffect(() => {
    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome")
      .then(response => response.json())
      .then(dados => {
        setEstados(dados);
      })
      .catch(error => {
        console.error("Erro ao buscar os estados:", error);
      });
  }, []);

  return (
    <div>
      <h1>Estados Brasileiros</h1>

      <ul>
        {estados.map(estado => (
          <li key={estado.id}>
            {estado.nome} ({estado.sigla})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;