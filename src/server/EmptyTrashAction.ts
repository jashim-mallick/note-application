"use server";

import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

const EmptyTrashAction = async (onlyExpired: boolean = false) => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        isSuccess: false,
        message: "Not authenticated",
      };
    }

    const whereClause =
      onlyExpired ?
        {
          userId: session.user.id,
          expiresAt: { lt: new Date() },
        }
      : {
          userId: session.user.id,
        };
    await prisma.trash.deleteMany({
      where: whereClause,
    });
    revalidatePath("/studio/trash");
    return {
      isSuccess: true,
      message: onlyExpired ? "Expired notes cleared" : "Trash emptied",
    };
  } catch (error) {
    console.error("Error emptying trash:", error);
    return {
      isSuccess: false,
      message: "Error emptying trash",
    };
  }
};
export default EmptyTrashAction;
