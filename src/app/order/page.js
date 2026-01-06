import { Suspense } from 'react'
import OrderForm from '@/components/OrderForm'

async function getCoffees() {
    const res = await fetch('https://api.sampleapis.com/coffee/hot', {
        next: { revalidate: 3600 }
    })
    return res.json()
}

export const metadata = {
    title: 'Place Order - Coffee Shop',
    description: 'Order your favorite coffee online',
}

export default async function OrderPage() {
    const coffees = await getCoffees()

    return (
        <div className="container py-10">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold mb-2">Place Your Order</h1>
                <p className="text-gray-600">
                    Choose from our selection of {coffees.length} hot coffees
                </p>
            </div>

            <Suspense fallback={<div>Loading form...</div>}>
                <OrderForm coffees={coffees} />
            </Suspense>
        </div>
    )
}