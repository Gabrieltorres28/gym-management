'use client'

import { useState, useMemo } from 'react'

// Tipos
type PaymentStatus = 'pagado' | 'pendiente' | 'vencido'
type MembershipType = 'mensual' | 'trimestral' | 'anual'

interface Member {
  id: number
  nombre: string
  telefono: string
  email: string
  tipoMembresia: MembershipType
  fechaPago: string
  proximoPago: string
  monto: number
  estado: PaymentStatus
}

// Datos ficticios
const initialMembers: Member[] = [
  {
    id: 1,
    nombre: 'Carlos Rodríguez',
    telefono: '+54 341 555-0101',
    email: 'carlos.r@email.com',
    tipoMembresia: 'mensual',
    fechaPago: '2026-01-15',
    proximoPago: '2026-02-15',
    monto: 15000,
    estado: 'vencido'
  },
  {
    id: 2,
    nombre: 'María González',
    telefono: '+54 341 555-0102',
    email: 'maria.g@email.com',
    tipoMembresia: 'mensual',
    fechaPago: '2026-02-10',
    proximoPago: '2026-03-10',
    monto: 15000,
    estado: 'pagado'
  },
  {
    id: 3,
    nombre: 'Juan Pérez',
    telefono: '+54 341 555-0103',
    email: 'juan.p@email.com',
    tipoMembresia: 'trimestral',
    fechaPago: '2025-12-01',
    proximoPago: '2026-03-01',
    monto: 42000,
    estado: 'pagado'
  },
  {
    id: 4,
    nombre: 'Ana Martínez',
    telefono: '+54 341 555-0104',
    email: 'ana.m@email.com',
    tipoMembresia: 'mensual',
    fechaPago: '2026-01-20',
    proximoPago: '2026-02-20',
    monto: 15000,
    estado: 'vencido'
  },
  {
    id: 5,
    nombre: 'Luis Fernández',
    telefono: '+54 341 555-0105',
    email: 'luis.f@email.com',
    tipoMembresia: 'mensual',
    fechaPago: '2026-02-05',
    proximoPago: '2026-03-05',
    monto: 15000,
    estado: 'pagado'
  },
  {
    id: 6,
    nombre: 'Sofia López',
    telefono: '+54 341 555-0106',
    email: 'sofia.l@email.com',
    tipoMembresia: 'anual',
    fechaPago: '2025-02-10',
    proximoPago: '2026-02-10',
    monto: 150000,
    estado: 'pendiente'
  },
  {
    id: 7,
    nombre: 'Diego Sánchez',
    telefono: '+54 341 555-0107',
    email: 'diego.s@email.com',
    tipoMembresia: 'mensual',
    fechaPago: '2026-01-25',
    proximoPago: '2026-02-25',
    monto: 15000,
    estado: 'vencido'
  },
  {
    id: 8,
    nombre: 'Laura Díaz',
    telefono: '+54 341 555-0108',
    email: 'laura.d@email.com',
    tipoMembresia: 'mensual',
    fechaPago: '2026-02-12',
    proximoPago: '2026-03-12',
    monto: 15000,
    estado: 'pagado'
  },
  {
    id: 9,
    nombre: 'Pedro Ramírez',
    telefono: '+54 341 555-0109',
    email: 'pedro.r@email.com',
    tipoMembresia: 'trimestral',
    fechaPago: '2025-11-15',
    proximoPago: '2026-02-15',
    monto: 42000,
    estado: 'vencido'
  },
  {
    id: 10,
    nombre: 'Valentina Torres',
    telefono: '+54 341 555-0110',
    email: 'valentina.t@email.com',
    tipoMembresia: 'mensual',
    fechaPago: '2026-02-08',
    proximoPago: '2026-03-08',
    monto: 15000,
    estado: 'pagado'
  }
]

export default function Home() {
  const [members, setMembers] = useState<Member[]>(initialMembers)
  const [filter, setFilter] = useState<'todos' | PaymentStatus>('todos')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)

  // Filtrar miembros
  const filteredMembers = useMemo(() => {
    return members.filter(member => {
      const matchesFilter = filter === 'todos' || member.estado === filter
      const matchesSearch = member.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           member.telefono.includes(searchTerm) ||
                           member.email.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesFilter && matchesSearch
    })
  }, [members, filter, searchTerm])

  // Estadísticas
  const stats = useMemo(() => {
    const total = members.length
    const pagados = members.filter(m => m.estado === 'pagado').length
    const pendientes = members.filter(m => m.estado === 'pendiente').length
    const vencidos = members.filter(m => m.estado === 'vencido').length
    const ingresosMes = members
      .filter(m => m.estado === 'pagado')
      .reduce((sum, m) => sum + m.monto, 0)
    
    return { total, pagados, pendientes, vencidos, ingresosMes }
  }, [members])

  // Registrar pago
  const handlePayment = (memberId: number) => {
    setMembers(prev => prev.map(member => {
      if (member.id === memberId) {
        const today = new Date()
        const nextPayment = new Date(today)
        
        // Calcular próximo pago según tipo de membresía
        switch (member.tipoMembresia) {
          case 'mensual':
            nextPayment.setMonth(nextPayment.getMonth() + 1)
            break
          case 'trimestral':
            nextPayment.setMonth(nextPayment.getMonth() + 3)
            break
          case 'anual':
            nextPayment.setFullYear(nextPayment.getFullYear() + 1)
            break
        }

        return {
          ...member,
          fechaPago: today.toISOString().split('T')[0],
          proximoPago: nextPayment.toISOString().split('T')[0],
          estado: 'pagado' as PaymentStatus
        }
      }
      return member
    }))
    setShowPaymentModal(false)
    setSelectedMember(null)
  }

  const getStatusColor = (estado: PaymentStatus) => {
    switch (estado) {
      case 'pagado':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'pendiente':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'vencido':
        return 'bg-red-100 text-red-800 border-red-200'
    }
  }

  const getStatusIcon = (estado: PaymentStatus) => {
    switch (estado) {
      case 'pagado':
        return '✓'
      case 'pendiente':
        return '⏱'
      case 'vencido':
        return '⚠'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
        <div className="px-4 py-6">
          <div className="flex items-center justify-between mb-1">
            <h1 className="text-2xl font-bold">💪 GymPay</h1>
            <div className="bg-blue-500 bg-opacity-50 px-3 py-1 rounded-full text-sm">
              {new Date().toLocaleDateString('es-AR', { day: '2-digit', month: 'long' })}
            </div>
          </div>
          <p className="text-blue-100 text-sm">Gestión de Cuotas</p>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="px-4 -mt-8 mb-6">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="bg-white rounded-xl shadow-md p-4 border-l-4 border-green-500">
            <div className="text-gray-500 text-xs mb-1">Al día</div>
            <div className="text-2xl font-bold text-green-600">{stats.pagados}</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 border-l-4 border-red-500">
            <div className="text-gray-500 text-xs mb-1">Vencidos</div>
            <div className="text-2xl font-bold text-red-600">{stats.vencidos}</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-md p-4 text-white">
          <div className="text-blue-100 text-xs mb-1">Ingresos del mes</div>
          <div className="text-2xl font-bold">{formatCurrency(stats.ingresosMes)}</div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="px-4 mb-4">
        <input
          type="text"
          placeholder="🔍 Buscar por nombre, teléfono o email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
        />
      </div>

      {/* Filter Tabs */}
      <div className="px-4 mb-4 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {(['todos', 'vencido', 'pendiente', 'pagado'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                filter === status
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-600 border border-gray-200'
              }`}
            >
              {status === 'todos' ? '📋 Todos' : ''}
              {status === 'vencido' ? '⚠️ Vencidos' : ''}
              {status === 'pendiente' ? '⏱️ Pendientes' : ''}
              {status === 'pagado' ? '✓ Al día' : ''}
              {status !== 'todos' && ` (${members.filter(m => m.estado === status).length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Members List */}
      <div className="px-4 space-y-3">
        {filteredMembers.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-500">No se encontraron resultados</p>
          </div>
        ) : (
          filteredMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-xl shadow-md p-4 border-l-4 transition-all active:scale-98"
              style={{
                borderLeftColor: 
                  member.estado === 'pagado' ? '#10b981' :
                  member.estado === 'pendiente' ? '#f59e0b' : '#ef4444'
              }}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{member.nombre}</h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <span>📱</span>
                      <span>{member.telefono}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>📧</span>
                      <span className="truncate">{member.email}</span>
                    </div>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(member.estado)}`}>
                  {getStatusIcon(member.estado)} {member.estado.toUpperCase()}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
                <div className="bg-gray-50 rounded-lg p-2">
                  <div className="text-gray-500 text-xs mb-1">Membresía</div>
                  <div className="font-semibold capitalize">{member.tipoMembresia}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-2">
                  <div className="text-gray-500 text-xs mb-1">Monto</div>
                  <div className="font-bold text-blue-600">{formatCurrency(member.monto)}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
                <div>
                  <div className="text-gray-500 text-xs mb-1">Último pago</div>
                  <div className="font-medium">{formatDate(member.fechaPago)}</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs mb-1">Próximo pago</div>
                  <div className={`font-medium ${member.estado === 'vencido' ? 'text-red-600' : ''}`}>
                    {formatDate(member.proximoPago)}
                  </div>
                </div>
              </div>

              {member.estado !== 'pagado' && (
                <button
                  onClick={() => {
                    setSelectedMember(member)
                    setShowPaymentModal(true)
                  }}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-semibold shadow-md active:scale-95 transition-transform"
                >
                  💳 Registrar Pago
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50">
          <div className="bg-white rounded-t-3xl w-full max-w-lg p-6 animate-slide-up">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Confirmar Pago</h2>
              <button
                onClick={() => {
                  setShowPaymentModal(false)
                  setSelectedMember(null)
                }}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <div className="font-bold text-lg mb-2">{selectedMember.nombre}</div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-gray-500 mb-1">Membresía</div>
                  <div className="font-medium capitalize">{selectedMember.tipoMembresia}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">Monto</div>
                  <div className="font-bold text-blue-600">{formatCurrency(selectedMember.monto)}</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => handlePayment(selectedMember.id)}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-transform"
              >
                ✓ Confirmar Pago
              </button>
              <button
                onClick={() => {
                  setShowPaymentModal(false)
                  setSelectedMember(null)
                }}
                className="w-full bg-gray-200 text-gray-700 py-4 rounded-xl font-semibold active:scale-95 transition-transform"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        .active\:scale-95:active {
          transform: scale(0.95);
        }
        .active\:scale-98:active {
          transform: scale(0.98);
        }
      `}</style>
    </div>
  )
}
