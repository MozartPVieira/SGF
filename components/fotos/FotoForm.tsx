"use client";

import { useState } from "react";
import { Family } from "@/services/familias.service";

type FotoFormProps = {
  titulo: string;
  setTitulo: (value: string) => void;

  imagemUrl: string;
  setImagemUrl: (value: string) => void;

  familyId: string;
  setFamilyId: (value: string) => void;

  familias: Family[];

  salvando: boolean;

  onSalvar: () => void;
  editando: boolean;
};

export default function FotoForm({
  titulo,
  setTitulo,
  imagemUrl,
  setImagemUrl,
  familyId,
  setFamilyId,
  familias,
  salvando,
  onSalvar,
  editando
}: FotoFormProps) {
  const [enviando, setEnviando] = useState(false);

  async function uploadImagem(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    setEnviando(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Erro no upload.");
      }

      const data = await response.json();

      setImagemUrl(data.url);
    } catch (err) {
      console.error(err);
      alert("Erro ao enviar imagem.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="rounded-lg border bg-white p-6 shadow space-y-5">

      <h2 className="text-xl font-semibold">
        Nova Foto
      </h2>

      <div>
        <label className="block mb-1 text-sm font-medium">
          Título
        </label>

        <input
          className="w-full rounded border p-2"
          placeholder="Digite o título da foto"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">
          Família
        </label>

        <select
          className="w-full rounded border p-2"
          value={familyId}
          onChange={(e) => setFamilyId(e.target.value)}
        >
          {familias.map((familia) => (
            <option
              key={familia.id}
              value={familia.id}
            >
              {familia.nome}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">
          Imagem
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={uploadImagem}
          className="w-full rounded border p-2"
        />
      </div>

      {enviando && (
        <div className="rounded bg-blue-50 p-3 text-blue-700">
          Enviando imagem...
        </div>
      )}

      {imagemUrl && (
        <div>
          <p className="mb-2 text-sm font-medium">
            Pré-visualização
          </p>

          <img
            src={imagemUrl}
            alt="Preview"
            className="h-64 w-full rounded-lg border object-cover shadow"
          />
        </div>
      )}

      <button
        onClick={onSalvar}
        disabled={salvando || enviando}
        className="w-full rounded bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {salvando
          ? "Salvando..."
          : enviando
          ? "Enviando..."
          : "Cadastrar Foto"}
      </button>

    </div>
  );
}