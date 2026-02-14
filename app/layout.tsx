import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GymPay - Gestión de Cuotas',
  description: 'Sistema de gestión de pagos para gimnasios',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
