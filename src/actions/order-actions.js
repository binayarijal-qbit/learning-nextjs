'use server'

import { orderSchema } from '@/lib/validations'
import { revalidatePath } from 'next/cache'


/* Calling External Backend API */
export async function createOrderViaAPI(data) {
    // 1. Validate data with Zod
    const validatedData = orderSchema.safeParse(data)

    if (!validatedData.success) {
        return {
            success: false,
            errors: validatedData.error.flatten().fieldErrors,
            message: 'Validation failed',
        }
    }

    try {
        // 2. Call your backend API
        const response = await fetch('https://your-backend-api.com/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(validatedData.data),
        })

        if (!response.ok) {
            const error = await response.json()
            return {
                success: false,
                message: error.message || 'Failed to create order',
            }
        }

        const result = await response.json()

        // 3. Revalidate pages that show orders
        // This clears Next.js cache so users see updated data
        revalidatePath('/orders')
        revalidatePath('/dashboard')

        return {
            success: true,
            data: result,
            message: 'Order created successfully!',
        }
    } catch (error) {
        console.error('Error creating order:', error)
        return {
            success: false,
            message: 'Network error. Please try again.',
        }
    }
}

const orders = [] // Mock in-memory storage

export async function createOrder(data) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    const validatedData = orderSchema.safeParse(data)

    if (!validatedData.success) {
        return {
            success: false,
            errors: validatedData.error.flatten().fieldErrors,
            message: 'Validation failed',
        }
    }

    try {
        // Simulate API call
        const newOrder = {
            id: Date.now().toString(),
            ...validatedData.data,
            status: 'pending',
            createdAt: new Date().toISOString(),
        }

        orders.push(newOrder)

        revalidatePath('/orders')
        revalidatePath('/dashboard')

        return {
            success: true,
            data: newOrder,
            message: 'Order created successfully!',
        }
    } catch (error) {
        console.error('Error:', error)
        return {
            success: false,
            message: 'Failed to create order.',
        }
    }
}

export async function getOrders() {
    await new Promise(resolve => setTimeout(resolve, 500))
    return orders
}