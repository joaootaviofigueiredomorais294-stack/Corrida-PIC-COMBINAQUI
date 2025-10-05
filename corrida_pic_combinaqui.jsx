import { useState } from "react";

export default function CorridaPicCombinaqui() {
  // Carrinhos iniciais
  const nomesCarrinhos = ["Augusto", "João", "Jean", "Tauan", "Michele", "Lucas"];
  const coresCarrinhos = [
    "bg-red-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-pink-500",
    "bg-purple-500"
  ];

  const [pontuacao, setPontuacao] = useState(
    Object.fromEntries(nomesCarrinhos.map((n) => [n, { pontos: 0, vendas: 0 }]))
  );

  const [produto, setProduto] = useState("PIC");
  const [valor, setValor] = useState(0);
  const [carrinho, setCarrinho] = useState(nomesCarrinhos[0]);

  // Função para calcular pontos
  const calcularPontos = (produto, valor) => {
    if (produto === "PIC") {
      return valor; // 1 ponto por real
    }
    if (produto === "COMBINAQUI") {
      if (valor >= 16 && valor <= 27) return 2;
      if (valor >= 37) return 4;
      return 0;
    }
    return 0;
  };

  // Adicionar venda e atualizar pontos
  const adicionarVenda = () => {
    const pontosGanhos = calcularPontos(produto, Number(valor));

    setPontuacao((prev) => ({
      ...prev,
      [carrinho]: {
        pontos: prev[carrinho].pontos + pontosGanhos,
        vendas: prev[carrinho].vendas + Number(valor)
      }
    }));

    setValor(0);
  };

  // Ranking (ordenado por pontos do menor para o maior)
  const ranking = [...Object.entries(pontuacao)].sort(
    (a, b) => a[1].pontos - b[1].pontos
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">🏁 CORRIDA PIC / COMBINAQUI 🏁</h1>

      {/* Formulário */}
      <div className="bg-white shadow-md rounded-2xl p-4 mb-8">
        <h2 className="text-xl font-semibold mb-4">Adicionar Venda</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <select
            value={produto}
            onChange={(e) => setProduto(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="PIC">PIC</option>
            <option value="COMBINAQUI">COMBINAQUI</option>
          </select>

          <input
            type="number"
            placeholder="Valor da venda (R$)"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            className="border p-2 rounded"
          />

          <select
            value={carrinho}
            onChange={(e) => setCarrinho(e.target.value)}
            className="border p-2 rounded"
          >
            {nomesCarrinhos.map((nome) => (
              <option key={nome} value={nome}>
                {nome}
              </option>
            ))}
          </select>

          <button
            onClick={adicionarVenda}
            className="bg-green-500 text-white px-4 py-2 rounded shadow hover:bg-green-600"
          >
            Adicionar
          </button>
        </div>
      </div>

      {/* Ranking Corrida */}
      <h2 className="text-2xl font-bold mb-4">Ranking da Corrida</h2>
      <div className="space-y-4">
        {ranking.map(([nome, dados], idx) => (
          <div key={nome} className="flex items-center gap-4">
            <div
              className={`h-10 w-10 flex items-center justify-center text-white font-bold rounded-full ${coresCarrinhos[nomesCarrinhos.indexOf(nome)]}`}
            >
              {idx + 1}
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <span className="font-semibold">{nome}</span>
                <span className="text-sm">{dados.pontos} pts | R${dados.vendas}</span>
              </div>
              <div className="bg-gray-300 h-4 rounded relative">
                <div
                  className={`h-4 rounded ${coresCarrinhos[nomesCarrinhos.indexOf(nome)]}`}
                  style={{ width: `${dados.pontos * 2}px`, maxWidth: "100%" }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
