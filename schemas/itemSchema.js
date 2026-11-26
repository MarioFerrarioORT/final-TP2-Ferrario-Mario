import { z } from "zod";

// Body de POST /items
const createItemSchema = z.object({
  nombre: z
    .string({ error: "nombre es obligatorio" })
    .trim()
    .min(1, "nombre no puede estar vacío"),
  cantidad: z
    .number({ error: "cantidad debe ser un número" })
    .int("cantidad debe ser entera")
    .min(0, "cantidad no puede ser negativa"),
});

// Body de PUT /items/:id (todos opcionales, pero al menos uno)
const updateItemSchema = createItemSchema
  .partial()
  .refine(
    (d) => Object.keys(d).length > 0,
    "Enviá al menos un campo para modificar"
  );

// Params de /items/:id (llegan como texto: se convierte a número)
const itemIdParamSchema = z.object({
  id: z.coerce
    .number({ error: "id debe ser un número" })
    .int("id debe ser entero")
    .positive("id debe ser positivo"),
});

// Query de GET /items?nombre=...
const queryItemsSchema = z.object({
  nombre: z.string().trim().min(1).optional(),
});

export {
  createItemSchema,
  updateItemSchema,
  itemIdParamSchema,
  queryItemsSchema,
};
