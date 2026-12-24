import TrashNoteCard from "@/components/Notes/TrashNoteCard";
import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Notifo | Trash",
  description: "Trash of Notifo notes application",
};

const page = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/auth/login");

  await prisma.trash.deleteMany({
    where: {
      userId: session.user.id,
      expiresAt: { lt: new Date() },
    },
  });

  const trashedNotes = await prisma.trash.findMany({
    where: { userId: session.user.id },
    orderBy: { deletedAt: "desc" },
  });

  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Trash</h1>
      <p className="text-muted-foreground mb-4 text-sm">
        Notes are permanently deleted after 30 days.
      </p>

      {trashedNotes.length === 0 ?
        <div className="text-muted-foreground py-20 text-center">
          <p>Trash is empty</p>
        </div>
      : <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trashedNotes.map((note) => (
            <TrashNoteCard
              key={note.id}
              id={note.id}
              title={note.title}
              content={note.content}
              deletedAt={note.deletedAt}
              expiresAt={note.expiresAt}
              backgroundId={note.backgroundId}
            />
          ))}
        </div>
      }
    </div>
  );
};
export default page;
