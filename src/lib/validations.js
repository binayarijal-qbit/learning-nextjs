import { z } from 'zod'

// Order form validation schema
export const orderSchema = z.object({
    name: z
        .string()
        .min(2, 'Name must be at least 2 characters')
        .max(50, 'Name must be less than 50 characters'),

    email: z
        .string()
        .email('Invalid email address'),

    phone: z
        .string()
        .regex(/^[0-9]{10}$/, 'Phone must be 10 digits')
        .optional()
        .or(z.literal('')),

    coffeeId: z
        .string()
        .min(1, 'Please select a coffee'),

    quantity: z
        .number()
        .min(1, 'Quantity must be at least 1')
        .max(10, 'Maximum 10 items per order'),

    size: z.enum(['small', 'medium', 'large'], {
        required_error: 'Please select a size',
    }),

    notes: z
        .string()
        .max(200, 'Notes must be less than 200 characters')
        .optional(),
})