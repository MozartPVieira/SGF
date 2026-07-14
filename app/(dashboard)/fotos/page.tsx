"use client";

import { useEffect, useState } from "react";

import {
  Foto,
  getFotos,
  createFoto,
  deleteFoto,
  updateFoto,
} from "@/services/fotos.service";

import {
  Family,
  getFamilias,
} from "@/services/familias.service";

import FotoForm from "@/components/fotos/FotoForm";
import FotoGrid from "@/components/fotos/FotoGrid";

export default function FotosPage() {
  const [fotos, setFotos] = useState<Foto[]>([]);
  const [familias, setFamilias] = useState<Family[]>([]);

  const [titulo, setTitulo] = useState("");
  const [imagemUrl, setImagemUrl] = useState("");
  const [familyId, setFamilyId] = useState("");

  const [loading, setLoading] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [fotoEditando, setFotoEditando] = useState<Foto | null>(null);
  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    setLoading(true);

    try {
      const [listaFotos, listaFamilias] = await Promise.all([
        getFotos(),
        getFamilias(),
      ]);

      setFotos(listaFotos);
      setFamilias(listaFamilias);

      if (listaFamilias.length > 0) {
        setFamilyId(listaFamilias[0].id);
      }

    } catch (err) {
      console.error(err);
      alert("Erro ao carregar dados.");

    } finally {
      setLoading(false);
    }
  }

  async function salvar() {
  if (!titulo || !imagemUrl || !familyId) {
    alert("Preencha todos os campos.");
    return;
  }

  setSalvando(true);

  try {
    if (fotoEditando) {
      await updateFoto(fotoEditando.id, {
        titulo,
        imagemUrl,
        familyId,
      });

      setFotoEditando(null);

    } else {
      await createFoto({
        titulo,
        imagemUrl,
        familyId,
      });
    }

    setTitulo("");
    setImagemUrl("");

    await carregarDados();

  } catch (err) {
    console.error(err);
    alert("Erro ao salvar foto.");

  } finally {
    setSalvando(false);
  }
}
function handleEdit(foto: {
  id: string;
  titulo: string;
  imagemUrl: string;
  familyId: string;
}) {
  setFotoEditando(foto);

  setTitulo(foto.titulo);
  setImagemUrl(foto.imagemUrl);
  setFamilyId(foto.familyId);
}
async function handleDelete(id: string) {
  if (!confirm("Deseja realmente excluir esta foto?")) {
    return;
  }

  try {
    await deleteFoto(id);

    setFotos((prev) =>
      prev.filter((foto) => foto.id !== id)
    );

  } catch (err) {
    console.error(err);
    alert("Erro ao excluir foto.");
  }
}

return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Fotos
      </h1>

      <FotoForm
        titulo={titulo}
        setTitulo={setTitulo}
        imagemUrl={imagemUrl}
        setImagemUrl={setImagemUrl}
        familyId={familyId}
        setFamilyId={setFamilyId}
        familias={familias}
        salvando={salvando}
        onSalvar={salvar}
      />

      {loading ? (
        <p>Carregando fotos...</p>
      ) : (
        <FotoGrid
          fotos={fotos}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}

    </div>
  );
}