# 💪 GymPay - Sistema de Gestión de Cuotas para Gimnasios

Sistema completo de gestión de pagos para gimnasios, optimizado para dispositivos móviles.

## 🚀 Características

- ✅ **Dashboard con estadísticas** en tiempo real
- 📊 **Alertas visuales** de pagos vencidos y pendientes
- 💳 **Registro de pagos** con un solo toque
- 🔍 **Búsqueda rápida** por nombre, teléfono o email
- 🏷️ **Filtros** por estado de pago
- 📱 **Diseño mobile-first** optimizado para celulares
- 💰 **Tres tipos de membresía**: mensual, trimestral y anual
- 📈 **Cálculo automático** de próximos pagos

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📱 Uso

El sistema viene precargado con 10 socios ficticios con diferentes estados de pago:

- **Al día (verde)**: Pagos registrados y activos
- **Pendientes (amarillo)**: Próximos a vencer
- **Vencidos (rojo)**: Cuotas atrasadas

### Funcionalidades principales:

1. **Vista de estadísticas**: Muestra socios al día, vencidos e ingresos del mes
2. **Buscar socios**: Por nombre, teléfono o email
3. **Filtrar por estado**: Todos, vencidos, pendientes o al día
4. **Registrar pago**: Click en el botón "Registrar Pago" para actualizar el estado

## 🎨 Tecnologías

- **Next.js 14** - Framework React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **React Hooks** - Gestión de estado

## 📂 Estructura del Proyecto

```
gym-management/
├── app/
│   ├── globals.css       # Estilos globales
│   ├── layout.tsx        # Layout principal
│   └── page.tsx          # Página principal con toda la lógica
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## 💡 Datos Ficticios

El sistema incluye 10 socios de ejemplo con:
- Nombres y contactos argentinos
- Diferentes tipos de membresías
- Estados de pago variados
- Montos en pesos argentinos (ARS)

## 🎯 Casos de Uso

- **Recepcionista**: Verificar rápidamente quién debe y registrar pagos
- **Dueño del gym**: Ver estadísticas de ingresos y morosidad
- **Seguimiento**: Alertas visuales de vencimientos próximos

---

Desarrollado con ❤️ para eliminar el lápiz y papel del gimnasio
