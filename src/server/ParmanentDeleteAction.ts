"use server";

import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

const ParmanentDeleteAction = async (trashId: string) => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return { isSuccess: false, message: "Not authenticated" };
    }

    await prisma.trash.deleteMany({
      where: {
        id: trashId,
        userId: session.user.id,
      },
    });
    revalidatePath("/studio/trash");
    return { isSuccess: true, message: "Note permanently deleted" };
  } catch (error) {
    console.error("Something went wrong ", error);
    return {
      isSuccess: false,
      message: "failed to delete note",
    };
  }
};

export default ParmanentDeleteAction;
