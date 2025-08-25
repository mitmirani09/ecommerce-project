import { renderHook, act } from '@testing-library/react'
import { useProductStore } from '../product-store'
import { Product } from '@/types/product'

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Nike Air Max 90',
    price: 120.00,
    description: 'Classic Nike sneakers',
    imageUrl: 'https://example.com/nike-air-max-90.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
]

describe('useProductStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    const { result } = renderHook(() => useProductStore())
    act(() => {
      result.current.setProducts([])
      result.current.setLoading(false)
      result.current.setError(null)
    })
  })

  it('initializes with empty state', () => {
    const { result } = renderHook(() => useProductStore())
    
    expect(result.current.products).toEqual([])
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(null)
  })

  it('sets products correctly', () => {
    const { result } = renderHook(() => useProductStore())
    
    act(() => {
      result.current.setProducts(mockProducts)
    })
    
    expect(result.current.products).toEqual(mockProducts)
  })

  it('sets loading state correctly', () => {
    const { result } = renderHook(() => useProductStore())
    
    act(() => {
      result.current.setLoading(true)
    })
    
    expect(result.current.loading).toBe(true)
  })

  it('sets error state correctly', () => {
    const { result } = renderHook(() => useProductStore())
    
    act(() => {
      result.current.setError('Failed to fetch products')
    })
    
    expect(result.current.error).toBe('Failed to fetch products')
  })
})