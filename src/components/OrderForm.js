'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { orderSchema } from '@/lib/validations'
import { createOrder } from '@/actions/order-actions'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'

export default function OrderForm({ coffees }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      coffeeId: '',
      quantity: 1,
      size: 'medium',
      notes: '',
    },
  })

  const selectedCoffeeId = watch('coffeeId')
  const selectedCoffee = coffees.find(c => c.id.toString() === selectedCoffeeId)

  async function onSubmit(data) {
    setIsSubmitting(true)
    setSubmitMessage(null)

    try {
      const result = await createOrder(data)

      if (result.success) {
        setSubmitMessage({
          type: 'success',
          text: result.message || 'Order created successfully!',
        })
        reset()
      } else {
        setSubmitMessage({
          type: 'error',
          text: result.message || 'Failed to create order',
        })
      }
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: 'An unexpected error occurred',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Place Your Order</CardTitle>
        <CardDescription>
          Fill out the form below to order your favorite coffee
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Personal Information</h3>
            
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="John Doe"
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && (
                <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="john@example.com"
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="phone">Phone (Optional)</Label>
              <Input
                id="phone"
                {...register('phone')}
                placeholder="1234567890"
                className={errors.phone ? 'border-red-500' : ''}
              />
              {errors.phone && (
                <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* Order Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Order Details</h3>
            
            <div>
              <Label htmlFor="coffeeId">Select Coffee *</Label>
              <Select
                value={watch('coffeeId')}
                onValueChange={(value) => setValue('coffeeId', value, { shouldValidate: true })}
              >
                <SelectTrigger className={errors.coffeeId ? 'border-red-500' : ''}>
                  <SelectValue placeholder="Choose a coffee" />
                </SelectTrigger>
                <SelectContent>
                  {coffees.map((coffee) => (
                    <SelectItem key={coffee.id} value={coffee.id.toString()}>
                      {coffee.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.coffeeId && (
                <p className="text-sm text-red-500 mt-1">{errors.coffeeId.message}</p>
              )}
              
              {selectedCoffee && (
                <div className="mt-2 p-3 bg-gray-50 rounded-md">
                  <p className="text-sm text-gray-600">{selectedCoffee.description}</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="quantity">Quantity *</Label>
                <Input
                  id="quantity"
                  type="number"
                  {...register('quantity', { valueAsNumber: true })}
                  min="1"
                  max="10"
                  className={errors.quantity ? 'border-red-500' : ''}
                />
                {errors.quantity && (
                  <p className="text-sm text-red-500 mt-1">{errors.quantity.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="size">Size *</Label>
                <Select
                  value={watch('size')}
                  onValueChange={(value) => setValue('size', value, { shouldValidate: true })}
                >
                  <SelectTrigger className={errors.size ? 'border-red-500' : ''}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="large">Large</SelectItem>
                  </SelectContent>
                </Select>
                {errors.size && (
                  <p className="text-sm text-red-500 mt-1">{errors.size.message}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Special Instructions (Optional)</Label>
              <Textarea
                id="notes"
                {...register('notes')}
                placeholder="Any special requests..."
                className={errors.notes ? 'border-red-500' : ''}
                rows={3}
              />
              {errors.notes && (
                <p className="text-sm text-red-500 mt-1">{errors.notes.message}</p>
              )}
            </div>
          </div>

          {/* Submit Message */}
          {submitMessage && (
            <div
              className={`p-4 rounded-md ${
                submitMessage.type === 'success'
                  ? 'bg-green-50 text-green-800'
                  : 'bg-red-50 text-red-800'
              }`}
            >
              {submitMessage.text}
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Place Order'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}