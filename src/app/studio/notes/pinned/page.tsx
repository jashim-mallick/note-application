import NoteCardAction from "@/components/Notes/NoteCardAction";
import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Notifo | Pinned Notes",
  description: "Pinned notes in the Notifo notes application",
};

const page = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/auth/login");

  const notes = await prisma.note.findMany({
    where: { userId: session.user.id, isPinned: true },
    orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
  });

  const pinnedNotes = notes.map((note) => ({
    id: note.id,
    title: note.title,
    content: note.content,
    createdAt: note.createdAt,
    backgroundId: note.backgroundId,
    isPinned: note.isPinned,
  }));

  return (
    <div className="">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pinnedNotes.map((note) => (
          <NoteCardAction
            key={note.id}
            id={note.id}
            title={note.title}
            content={note.content}
            createdAt={note.createdAt}
            backgroundId={note.backgroundId}
            isPinned={note.isPinned}
          />
        ))}
      </div>
    </div>
  );
};
export default page;
