"use client";

import { Button } from "@/components/shadcnui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/shadcnui/card";
import { getBackgroundImage } from "@/lib/backgrounds";
import ParmanentDeleteAction from "@/server/ParmanentDeleteAction";
import RestoreNoteAction from "@/server/RestoreNoteAction";

import { format } from "date-fns";
import { RotateCcw, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

type TrashNoteCardProps = {
  id: string;
  title: string | null;
  content: string;
  deletedAt: Date;
  expiresAt: Date;
  backgroundId?: string | null;
};

const TrashNoteCard = ({
  id,
  title,
  content,
  deletedAt,
  expiresAt,
  backgroundId,
}: TrashNoteCardProps) => {
  const [isPending, setIsPending] = useState(false);
  const [now] = useState(() => Date.now());

  const daysLeft = Math.ceil(
    (new Date(expiresAt).getTime() - now) / (1000 * 60 * 60 * 24),
  );
  const isExpired = daysLeft <= 0;

  const backgroundImage = getBackgroundImage(backgroundId ?? null);

  const handleRestore = async () => {
    setIsPending(true);

    try {
      const result = await RestoreNoteAction(id);
      if (result) {
        return {
          isSuccess: true,
          message: "Note restored successfully",
        };
      }
    } catch (error) {
      console.error("Error restoring note:", error);
      toast.error("Failed to restore note");
    } finally {
      setIsPending(false);
    }
  };

  const handlePermanentDelete = async () => {
    if (!confirm("Delete forever? This cannot be undone.")) return;

    setIsPending(true);
    try {
      const result = await ParmanentDeleteAction(id);
      if (result.isSuccess) {
        toast.success("Note permanently deleted");
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Error deleting note:", error);
      toast.error("Failed to delete");
    } finally {
      setIsPending(false);
    }
  };
  console.log("Background ID:", backgroundId);
  console.log("Image URL:", `/backgrounds/${backgroundId}.jpg`);
  return (
    <Card className="group relative isolate flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      {backgroundImage && (
        <div className="absolute inset-0 -z-10">
          <Image
            src={backgroundImage}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
          <div className="bg-background/70 absolute inset-0" />
        </div>
      )}

      <CardHeader>
        <CardTitle className="line-clamp-1 text-base">
          {title?.trim() ? title : "Untitled"}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-muted-foreground line-clamp-3 text-sm">{content}</p>
        <p className="text-muted-foreground mt-2 text-xs">
          Deleted {format(new Date(deletedAt), "MMM d, yyyy")}
          <span className="text-muted-foreground/70 mx-3">
            {" "}
            {daysLeft > 0 ? `${daysLeft} days left` : " Expired"}
          </span>
        </p>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleRestore}
          disabled={isPending || isExpired}>
          <RotateCcw className="mr-2 size-3.5" />
          Restore
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={handlePermanentDelete}
          disabled={isPending}>
          <Trash2 className="mr-2 size-3.5" />
          Delete Forever
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TrashNoteCard;
