"use server";

import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

const RestoreNoteAction = async (trashId: string) => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return { isSuccess: false, message: "Not authenticated" };
    }

    const trashedNote = await prisma.trash.findFirst({
      where: { id: trashId, userId: session.user.id },
    });

    if (!trashedNote) {
      return { isSuccess: false, message: "Note not found in trash" };
    }

    if (trashedNote.expiresAt < new Date()) {
      return {
        isSuccess: false,
        message: "Note has expired and cannot be restored",
      };
    }

    await prisma.$transaction([
      prisma.note.create({
        data: {
          userId: session.user.id,
          title: trashedNote.title,
          content: trashedNote.content,
          isPinned: trashedNote.isPinned,
          backgroundId: trashedNote.backgroundId,
        },
      }),
      prisma.trash.delete({
        where: { id: trashId },
      }),
    ]);

    revalidatePath("/studio");
    revalidatePath("/studio/trash");
  } catch (error) {
    console.error("Error restoring note:", error);
    return {
      isSuccess: false,
      message: "An error occurred while restoring the note",
    };
  }
};

export default RestoreNoteAction;
