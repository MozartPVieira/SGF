import FotoCard from "./FotoCard";

type Foto = {
  id: string;
  titulo: string;
  imagemUrl: string;
  familyId: string;
  family: {
    nome: string;
  };
};

type FotoGridProps = {
  fotos: Foto[];
  onDelete: (id: string) => void;
  onEdit: (foto: {
    id: string;
    titulo: string;
    imagemUrl: string;
    familyId: string;
  }) => void;
};

export default function FotoGrid({
  fotos,
  onDelete,
  onEdit,
}: FotoGridProps) {
  if (fotos.length === 0) {
    return (
      <p className="text-gray-500">
        Nenhuma foto cadastrada.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {fotos.map((foto) => (
        <FotoCard
          key={foto.id}
          foto={foto}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}