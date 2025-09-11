import React, { useState, useEffect } from "react";

export default function CurrencyCalculator() {
    const [usd, setUsd] = useState("");
    const [bankRate, setBankRate] = useState("");
    const [ptax, setPtax] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

const fetchPTAX = async () => {
    try {
        setLoading(true);
        const response = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL");
        const data = await response.json();

        if (data && data.USDBRL) {
        setPtax(parseFloat(data.USDBRL.ask)); // pega o valor de venda
        } else {
        console.error("Resposta inesperada da API:", data);
        }
    } catch (error) {
        console.error("Erro ao buscar cotação:", error);
    } finally {
        setLoading(false);
    }
};

useEffect(() => {
    fetchPTAX();
}, []);

const calculate = () => {
    if (!usd || !bankRate || !ptax) return;

    const usdValue = parseFloat(usd);
    const bankR = parseFloat(bankRate);
    const ptaxR = parseFloat(ptax);

    const valorPtax = usdValue * ptaxR;
    const valorBanco = usdValue * bankR;
    const valorFinal = valorBanco * 1.035; // IOF 3,5%
    const diffReais = valorFinal - valorPtax;
    const diffPercent = ((valorFinal / valorPtax - 1) * 100).toFixed(2);

    setResult({
        valorPtax: valorPtax.toFixed(2),
        valorBanco: valorBanco.toFixed(2),
        valorFinal: valorFinal.toFixed(2),
        diffReais: diffReais.toFixed(2),
        diffPercent,
    });
};

return (
<div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
    <h1 className="text-2xl font-bold mb-6">
    💳 Calculadora Dólar → Cartão
    </h1>

    <div className="grid gap-4 w-full max-w-sm">
    {/* Input USD */}
    <div>
        <label className="text-gray-400">Insira o valor em dólares</label>
        <input
        type="number"
        placeholder="Valor em USD"
        value={usd}
        onChange={(e) => setUsd(e.target.value)}
        className="p-3 rounded-xl bg-gray-800 border border-gray-700 text-white w-full"
        />
    </div>

    {/* Input Banco */}
    <div>
        <label className="text-gray-400">Insira a cotação do seu banco</label>
        <input
        type="number"
        placeholder="Cotação do Banco (ex: 5.63)"
        value={bankRate}
        onChange={(e) => setBankRate(e.target.value)}
        className="p-3 rounded-xl bg-gray-800 border border-gray-700 text-white w-full"
        />
    </div>

    {/* PTAX */}
    <div>
        <label className="text-gray-400">Cotação PTAX</label>
        <div className="p-3 rounded-xl bg-gray-800 border border-gray-700 flex justify-between items-center">
        {loading ? (
            <p className="text-gray-400">🔄 Atualizando PTAX...</p>
        ) : ptax === null ? (
            <p className="text-gray-400">Carregando PTAX...</p>
        ) : (
            <p>
            📈 PTAX atual (USD → BRL): <b>R$ {ptax.toFixed(2)}</b>
            </p>
        )}
        <button
            onClick={fetchPTAX}
            className="ml-3 px-3 py-1 text-sm bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-lg transition"
        >
            Atualizar
        </button>
        </div>
    </div>

    {/* Botão Calcular */}
    <button
        onClick={calculate}
        disabled={!usd || !bankRate || ptax === null}
        className="p-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition disabled:opacity-50"
    >
        Calcular
    </button>

    {/* Resultado */}
    {result && (
        <div className="mt-6 p-4 bg-gray-800 rounded-xl shadow-lg">
        <p className="mb-2 text-lg font-semibold">📊 Resumo</p>
        <p>🔹 Valor com PTAX: <b>R$ {result.valorPtax}</b></p>
        <p>🔹 Valor com Banco (sem IOF): <b>R$ {result.valorBanco}</b></p>
        <p>
            🔹 Valor final no cartão (com IOF):{" "}
            <b className="text-green-400">R$ {result.valorFinal}</b>
        </p>
        <hr className="my-3 border-gray-700" />
        <p>
            ⚠️ Diferença para PTAX:{" "}
            <b>R$ {result.diffReais} ({result.diffPercent}%)</b>
        </p>
        </div>
    )}
    </div>
</div>
);
}
