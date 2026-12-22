"use server";

import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

const MoveToTrashAction = async (noteId: string) => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session) {
      return { isSuccess: false, message: "Not authenticated" };
    }

    const note = await prisma.note.findFirst({
      where: {
        id: noteId,
        userId: session.user.id,
      },
    });

    if (!note) {
      return { isSuccess: false, message: "note not found" };
    }

    await prisma.$transaction([
      prisma.trash.create({
        data: {
          userId: session.user.id,
          title: note.title,
          content: note.content,
          isPinned: note.isPinned,
          backgroundId: note.backgroundId,
          originalId: note.id,
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        },
      }),
      prisma.note.delete({
        where: {
          id: note.id,
        },
      }),
    ]);

    revalidatePath("/studio");
    revalidatePath("/studio/trash");
    return { isSuccess: true, message: "Note moved to trash successfully" };
  } catch (error) {
    console.error("Error moving note to trash:", error);
    return {
      isSuccess: false,
      message: "An error occurred while moving the note to trash",
    };
  }
};

export default MoveToTrashAction;
