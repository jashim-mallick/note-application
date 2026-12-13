"use client";

import { getBackgroundImage } from "@/lib/backgrounds";
import { UpdateNoteType, updateNoteSchema } from "@/lib/schema/noteSchema";
import { updateNoteAction } from "@/server/UpdateNoteAction";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import BackgroundPicker from "../Notes/BackGroundPicker";
import { Button } from "../shadcnui/button";
import { Field, FieldError } from "../shadcnui/field";
import { Input } from "../shadcnui/input";
import { Textarea } from "../shadcnui/textarea";

type EditNoteFormProps = {
  note: {
    id: string;
    title: string | null;
    content: string;
    backgroundId: string | null;
  };
};

const EditNoteForm = ({ note }: EditNoteFormProps) => {
  const router = useRouter();

  const {
    handleSubmit,
    control,
    watch,

    formState: { isSubmitting },
  } = useForm<UpdateNoteType>({
    resolver: zodResolver(updateNoteSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      id: note.id,
      title: note.title ?? "",
      content: note.content,
      backgroundId: note.backgroundId,
    },
  });

  const content = watch("content");
  const backgroundId = watch("backgroundId");
  const backgroundImage = getBackgroundImage(backgroundId ?? null);

  const onSubmit = async (data: UpdateNoteType) => {
    if (!data.content?.trim()) return;

    try {
      const result = await updateNoteAction({
        id: data.id,
        title: data.title ?? null,
        content: data.content,
        backgroundId: data.backgroundId,
      });

      if (result.isSuccess) {
        toast.success("Note updated");
        router.push("/studio");
        router.refresh();
      } else {
        toast.error(result.message || "Failed to update note");
        console.error(result.message);
      }
    } catch (error) {
      console.error("Update note failed:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleCancel = () => {
    if (confirm("Discard unsaved changes?")) {
      router.push("/studio");
    }
  };

  return (
    <div className="mx-auto mb-8 w-full max-w-2xl">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-card ring-border relative isolate rounded-lg border px-2 shadow-sm ring-1"
        noValidate>
        {backgroundImage && (
          <div className="absolute inset-0 -z-10 overflow-hidden rounded-lg">
            <Image
              src={backgroundImage}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
            />
            <div className="bg-background/70 absolute inset-0" />
          </div>
        )}

        <Controller
          name="title"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <Input
                {...field}
                id="title"
                value={field.value ?? ""}
                placeholder="Title"
                className="border-0 bg-transparent focus-visible:ring-0"
                aria-invalid={fieldState.invalid}
                autoFocus
              />
              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />

        <Controller
          name="content"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <Textarea
                {...field}
                id="content"
                placeholder="Take a note..."
                className="min-h-[100px] resize-none border-0 bg-transparent focus-visible:ring-0"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />

        <div className="flex flex-col gap-3 p-3">
          <Controller
            name="backgroundId"
            control={control}
            render={({ field }) => (
              <BackgroundPicker
                value={field.value ?? null}
                onChange={field.onChange}
              />
            )}
          />

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={handleCancel}
              disabled={isSubmitting}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || !content?.trim()}>
              {isSubmitting ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditNoteForm;
