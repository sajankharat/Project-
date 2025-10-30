import { createClient } from '@supabase/supabase-js'

// Supabase configuration - these will be set after credentials are obtained
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || ''
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || ''

// Fallback to mock data when Supabase is not configured
export const useMockData = !supabaseUrl || supabaseUrl === '' || supabaseUrl === 'YOUR_SUPABASE_URL'

// Create Supabase client instance only if URL and key are provided
let supabase = null as any

if (!useMockData && supabaseUrl && supabaseAnonKey && supabaseUrl !== 'YOUR_SUPABASE_URL') {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey)
  } catch (error) {
    console.error('Failed to create Supabase client:', error)
    supabase = null
  }
}

if (useMockData) {
  console.warn('Using mock data - Supabase not configured')
}

// API service functions
export const productAPI = {
  // Get all products
  async getProducts(category?: string, brand?: string, limit = 20, offset = 0) {
    try {
      if (!supabase) throw new Error('Supabase client not available')
      
      const { data, error } = await supabase.functions.invoke('product-api', {
        body: { method: 'GET', endpoint: 'product', category, brand, limit, offset }
      })
      
      if (error) throw error
      return data?.data || []
    } catch (error) {
      console.error('Error fetching products:', error)
      throw error
    }
  },

  // Get single product with reviews
  async getProduct(productId: string) {
    try {
      if (!supabase) throw new Error('Supabase client not available')
      
      const { data, error } = await supabase.functions.invoke('product-api', {
        body: { method: 'GET', endpoint: 'product', productId }
      })
      
      if (error) throw error
      return data?.data
    } catch (error) {
      console.error('Error fetching product:', error)
      throw error
    }
  },

  // Create new product (admin only)
  async createProduct(productData: any) {
    try {
      const { data, error } = await supabase.functions.invoke('product-api', {
        body: { method: 'POST', endpoint: 'product', ...productData }
      })
      
      if (error) throw error
      return data?.data
    } catch (error) {
      console.error('Error creating product:', error)
      throw error
    }
  },

  // Add review
  async addReview(reviewData: any) {
    try {
      const { data, error } = await supabase.functions.invoke('product-api', {
        body: { method: 'POST', endpoint: 'review', ...reviewData }
      })
      
      if (error) throw error
      return data?.data
    } catch (error) {
      console.error('Error adding review:', error)
      throw error
    }
  },

  // Mark review as helpful
  async markReviewHelpful(reviewId: string) {
    try {
      const { data, error } = await supabase.functions.invoke('product-api', {
        body: { method: 'POST', endpoint: 'helpful', reviewId }
      })
      
      if (error) throw error
      return data?.data
    } catch (error) {
      console.error('Error marking review helpful:', error)
      throw error
    }
  }
}

export const paymentAPI = {
  // Create payment intent
  async createPaymentIntent(paymentData: any) {
    try {
      const { data, error } = await supabase.functions.invoke('payment-intent', {
        body: paymentData
      })
      
      if (error) throw error
      return data?.data
    } catch (error) {
      console.error('Error creating payment intent:', error)
      throw error
    }
  },

  // Confirm order
  async confirmOrder(paymentIntentId: string) {
    try {
      const { data, error } = await supabase.functions.invoke('order-confirmation', {
        body: { paymentIntentId }
      })
      
      if (error) throw error
      return data?.data
    } catch (error) {
      console.error('Error confirming order:', error)
      throw error
    }
  }
}

export const cartAPI = {
  // Save cart session
  async saveCartSession(sessionId: string, items: any[], userId?: string) {
    try {
      const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
      const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)

      const { data, error } = await supabase
        .from('cart_sessions')
        .upsert({
          session_id: sessionId,
          user_id: userId,
          items,
          total_items: totalItems,
          total_price: totalPrice,
          updated_at: new Date().toISOString()
        })

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error saving cart session:', error)
      throw error
    }
  },

  // Get cart session
  async getCartSession(sessionId: string) {
    try {
      const { data, error } = await supabase
        .from('cart_sessions')
        .select('*')
        .eq('session_id', sessionId)
        .maybeSingle()

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error fetching cart session:', error)
      throw error
    }
  },

  // Clear cart session
  async clearCartSession(sessionId: string) {
    try {
      const { error } = await supabase
        .from('cart_sessions')
        .delete()
        .eq('session_id', sessionId)

      if (error) throw error
    } catch (error) {
      console.error('Error clearing cart session:', error)
      throw error
    }
  }
}

// Fallback to mock data when Supabase is not configured