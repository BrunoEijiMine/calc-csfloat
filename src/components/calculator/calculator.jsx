import React, { useState } from "react";

export default function CurrencyCalculator() {
const [usd, setUsd] = useState("");
const [ptax, setPtax] = useState("");
const [rate, setRate] = useState("");
const [result, setResult] = useState(null);

const calculate = () => {
if (!usd || !rate || !ptax) return;

const usdValue = parseFloat(usd);
const ptaxValue = parseFloat(ptax);
const bankRate = parseFloat(rate);

// Conversão usando PTAX
const valorPtax = usdValue * ptaxValue;

// Conversão com o banco (sem IOF ainda)
const valorBanco = usdValue * bankRate;

// Valor final com IOF 3,5%
const valorFinal = valorBanco * 1.035;

// Diferenças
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
    <h1 className="text-2xl font-bold mb-6">💳 Dólar → BRL CSFloat</h1>

    <div className="grid gap-4 w-full max-w-sm">
    <input
        type="number"
        placeholder="Valor em USD"
        value={usd}
        onChange={(e) => setUsd(e.target.value)}
        className="p-3 rounded-xl bg-gray-800 border border-gray-700 text-white"
    />

    <input
        type="number"
        placeholder="PTAX Oficial (ex: 5.50)"
        value={ptax}
        onChange={(e) => setPtax(e.target.value)}
        className="p-3 rounded-xl bg-gray-800 border border-gray-700 text-white"
    />

    <input
        type="number"
        placeholder="Cotação do Banco (ex: 5.63)"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
        className="p-3 rounded-xl bg-gray-800 border border-gray-700 text-white"
    />

    <button
        onClick={calculate}
        className="p-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition"
    >
        Calcular
    </button>
    </div>

    {result && (
    <div className="mt-6 p-4 bg-gray-800 rounded-xl shadow-lg w-full max-w-sm">
        <p className="mb-2">📊 <b>Resumo</b></p>
        <p>🔹 Valor com PTAX: <b>R$ {result.valorPtax}</b></p>
        <p>🔹 Valor com Banco (sem IOF): <b>R$ {result.valorBanco}</b></p>
        <p>🔹 Valor final no cartão (com IOF): <b className="text-green-400">R$ {result.valorFinal}</b></p>
        <hr className="my-3 border-gray-700" />
        <p>⚠️ Diferença para PTAX: <b>R$ {result.diffReais}</b> ({result.diffPercent}%)</p>
    </div>
    )}
</div>
);
}
