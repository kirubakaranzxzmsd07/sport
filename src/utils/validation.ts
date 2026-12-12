import { z } from 'zod'

export const emailField = z.email('Enter a valid email address, like name@example.com')
export const phoneField = z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number')
export const pincodeField = z.string().regex(/^\d{6}$/, 'Enter a 6-digit PIN code')
export const passwordField = z
  .string()
  .min(8, 'Use at least 8 characters')
  .regex(/[A-Za-z]/, 'Include at least one letter')
  .regex(/\d/, 'Include at least one number')

export function requiredField(label: string) {
  return z.string().trim().min(1, `Enter ${label}`)
}

export const addressSchema = z.object({
  name: requiredField('the full name'),
  phone: phoneField,
  line1: requiredField('the address'),
  line2: z.string().optional(),
  city: requiredField('the city'),
  state: z.string().min(1, 'Select a state'),
  pincode: pincodeField,
})

export type AddressForm = z.infer<typeof addressSchema>

export const STATES = [
  'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh',
  'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry',
  'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
  'West Bengal',
]
