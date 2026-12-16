import z from "zod";

const MAX_TITLE_LENGTH = 70;

const baseNoteSchema = z.object({
  title: z
    .string()
    .max(
      MAX_TITLE_LENGTH,
      `Title must be at most ${MAX_TITLE_LENGTH} characters`,
    )
    .optional(),

  content: z
    .string()
    .trim()
    .min(1, "Content cannot be empty")
    .max(10000, "Content must be at most 10000 characters"),

  backgroundId: z.string().nullable().optional(),
});

export const createNoteSchema = baseNoteSchema;

export const updateNoteSchema = z
  .object({
    title: z.string().nullable().optional(),
    content: z
      .string()
      .trim()
      .min(1, "Content cannot be empty")
      .max(10000, "Content must be at most 10000 characters"),
    backgroundId: z.string().nullable().optional(),
    id: z.string().min(1, "Note ID is required"),
  })
  .superRefine((data, ctx) => {
    if (data.title && data.title.length > MAX_TITLE_LENGTH) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Title exceeds ${MAX_TITLE_LENGTH} characters. Please shorten it.`,
        path: ["title"],
      });
    }
  });

export const updateNoteSchemaLenient = z.object({
  title: z
    .string()
    .max(
      MAX_TITLE_LENGTH,
      `Title must be at most ${MAX_TITLE_LENGTH} characters`,
    )
    .nullable()
    .optional()
    .or(z.string().min(MAX_TITLE_LENGTH + 1)),
  content: z
    .string()
    .trim()
    .min(1, "Content cannot be empty")
    .max(10000, "Content must be at most 10000 characters"),
  backgroundId: z.string().nullable().optional(),
  id: z.string().min(1, "Note ID is required"),
});

export type NoteType = z.infer<typeof baseNoteSchema>;
export type UpdateNoteType = z.infer<typeof updateNoteSchema>;
