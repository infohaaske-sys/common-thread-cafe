'use client'
import { create } from 'zustand'
import { MenuItem } from './menu-data'

export type SelectedModifiers = Record<string, string | string[]>

export type CartItem = {
  cartId: string
  item: MenuItem
  quantity: number
  modifiers: SelectedModifiers
  note: string
  totalPrice: number
}

export type OrderStatus = 'received' | 'preparing' | 'ready' | 'completed'

export type Order = {
  id: string
  items: CartItem[]
  subtotal: number
  tax: number
  total: number
  status: OrderStatus
  pickupName: string
  orderNumber: string
  placedAt: Date
  estimatedMinutes: number
  paymentMethod: string
}

export type AppView =
  | 'splash'
  | 'home'
  | 'menu'
  | 'item-detail'
  | 'cart'
  | 'checkout'
  | 'order-tracking'
  | 'ready-pickup'
  | 'staff'
  | 'retail'
  | 'profile'

type StoreState = {
  // Navigation
  currentView: AppView
  viewParams: Record<string, string>
  viewHistory: AppView[]

  // Cart
  cartItems: CartItem[]
  cartOpen: boolean

  // Orders
  currentOrder: Order | null
  orderHistory: Order[]
  staffOrders: Order[]

  // UI
  selectedCategoryId: string | null

  // Actions — navigation
  navigate: (view: AppView, params?: Record<string, string>) => void
  goBack: () => void

  // Actions — cart
  addToCart: (item: MenuItem, qty: number, modifiers: SelectedModifiers, note: string, unitPrice: number) => void
  removeFromCart: (cartId: string) => void
  updateQuantity: (cartId: string, qty: number) => void
  clearCart: () => void
  setCartOpen: (open: boolean) => void

  // Actions — orders
  placeOrder: (pickupName: string, paymentMethod: string) => Order
  advanceOrderStatus: (orderId: string) => void
  completeOrder: (orderId: string) => void

  // Actions — categories
  setSelectedCategory: (id: string | null) => void
}

function generateId(): string {
  return Math.random().toString(36).slice(2, 9)
}

function generateOrderNumber(): string {
  return String(Math.floor(100 + Math.random() * 900))
}

const TAX_RATE = 0.0875

export const useStore = create<StoreState>((set, get) => ({
  currentView: 'splash',
  viewParams: {},
  viewHistory: [],

  cartItems: [],
  cartOpen: false,

  currentOrder: null,
  orderHistory: [],
  staffOrders: [],

  selectedCategoryId: null,

  navigate: (view, params = {}) => {
    set(state => ({
      viewHistory: [...state.viewHistory.slice(-9), state.currentView],
      currentView: view,
      viewParams: params,
    }))
  },

  goBack: () => {
    set(state => {
      const history = [...state.viewHistory]
      const prev = history.pop() ?? 'home'
      return { currentView: prev, viewHistory: history, viewParams: {} }
    })
  },

  addToCart: (item, qty, modifiers, note, unitPrice) => {
    const cartId = generateId()
    set(state => ({
      cartItems: [
        ...state.cartItems,
        { cartId, item, quantity: qty, modifiers, note, totalPrice: unitPrice * qty },
      ],
    }))
  },

  removeFromCart: (cartId) => {
    set(state => ({ cartItems: state.cartItems.filter(i => i.cartId !== cartId) }))
  },

  updateQuantity: (cartId, qty) => {
    if (qty <= 0) {
      get().removeFromCart(cartId)
      return
    }
    set(state => ({
      cartItems: state.cartItems.map(i =>
        i.cartId === cartId
          ? { ...i, quantity: qty, totalPrice: (i.totalPrice / i.quantity) * qty }
          : i
      ),
    }))
  },

  clearCart: () => set({ cartItems: [] }),

  setCartOpen: (open) => set({ cartOpen: open }),

  placeOrder: (pickupName, paymentMethod) => {
    const { cartItems } = get()
    const subtotal = cartItems.reduce((sum, i) => sum + i.totalPrice, 0)
    const tax = subtotal * TAX_RATE
    const total = subtotal + tax
    const maxPrepTime = Math.max(...cartItems.map(i => i.item.prepTime ?? 5))

    const order: Order = {
      id: generateId(),
      items: [...cartItems],
      subtotal,
      tax,
      total,
      status: 'received',
      pickupName,
      orderNumber: generateOrderNumber(),
      placedAt: new Date(),
      estimatedMinutes: maxPrepTime + 2,
      paymentMethod,
    }

    set(state => ({
      currentOrder: order,
      staffOrders: [order, ...state.staffOrders],
      cartItems: [],
      currentView: 'order-tracking',
      viewParams: {},
    }))

    return order
  },

  advanceOrderStatus: (orderId) => {
    const next: Record<OrderStatus, OrderStatus> = {
      received:   'preparing',
      preparing:  'ready',
      ready:      'completed',
      completed:  'completed',
    }
    set(state => {
      const update = (o: Order) =>
        o.id === orderId ? { ...o, status: next[o.status] } : o

      const updatedOrder = state.currentOrder?.id === orderId
        ? update(state.currentOrder)
        : state.currentOrder

      return {
        currentOrder: updatedOrder as Order | null,
        staffOrders: state.staffOrders.map(update),
      }
    })
  },

  completeOrder: (orderId) => {
    set(state => {
      const order = state.staffOrders.find(o => o.id === orderId)
      if (!order) return {}
      const completed = { ...order, status: 'completed' as OrderStatus }
      return {
        staffOrders: state.staffOrders.filter(o => o.id !== orderId),
        orderHistory: [completed, ...state.orderHistory],
        currentOrder: state.currentOrder?.id === orderId ? completed : state.currentOrder,
      }
    })
  },

  setSelectedCategory: (id) => set({ selectedCategoryId: id }),
}))

// Selectors
export const cartCount = (state: StoreState) =>
  state.cartItems.reduce((sum, i) => sum + i.quantity, 0)

export const cartSubtotal = (state: StoreState) =>
  state.cartItems.reduce((sum, i) => sum + i.totalPrice, 0)
