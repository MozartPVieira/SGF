import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const body = await request.json();

    const fotoAtualizada = await prisma.foto.update({
      where: { id },
      data: {
        titulo: body.titulo,
        imagemUrl: body.imagemUrl,
        familyId: body.familyId,
      },
    });

    return NextResponse.json(fotoAtualizada);

  } catch (error) {
    console.error("Erro ao atualizar foto:", error);

    return NextResponse.json(
      { error: "Erro ao atualizar foto" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    console.log("DELETE FOTO:", id);

    await prisma.foto.delete({
      where: { id },
    });

    return NextResponse.json({ ok: true });

  } catch (error) {
    console.error("Erro ao deletar foto:", error);

    return NextResponse.json(
      { error: "Erro ao deletar foto" },
      { status: 500 }
    );
  }
}