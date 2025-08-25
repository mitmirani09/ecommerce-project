import { render, screen } from '@testing-library/react'
import { ProductCard } from '../ProductCard'
import { Product } from '@/types/product'

const mockProduct: Product = {
  id: '1',
  name: 'Nike Air Max 90',
  price: '120.00',
  description: 'Classic Nike sneakers with Air Max technology',
  imageUrl: 'https://example.com/nike-air-max-90.jpg',
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
}

describe('ProductCard', () => {
  it('renders product information correctly', () => {
    render(<ProductCard product={mockProduct} />)
    
    expect(screen.getByText('Nike Air Max 90')).toBeInTheDocument()
    expect(screen.getByText('$120.00')).toBeInTheDocument()
    expect(screen.getByText('Classic Nike sneakers with Air Max technology')).toBeInTheDocument()
    
    const image = screen.getByAltText('Nike Air Max 90')
    expect(image).toBeInTheDocument()
  })

  it('handles missing image gracefully', () => {
    const productWithoutImage = { ...mockProduct, imageUrl: '' }
    render(<ProductCard product={productWithoutImage} />)
    
    // When no image, it shows an SVG placeholder instead
    const svgElement = document.querySelector('svg')
    expect(svgElement).toBeInTheDocument()
  })

  it('formats price correctly', () => {
    const expensiveProduct = { ...mockProduct, price: '1234.56' }
    render(<ProductCard product={expensiveProduct} />)
    
    expect(screen.getByText('$1234.56')).toBeInTheDocument()
  })

  it('shows add to cart button when callback provided', () => {
    const mockAddToCart = jest.fn()
    render(<ProductCard product={mockProduct} onAddToCart={mockAddToCart} />)
    
    const addButton = screen.getByText('Add to Cart')
    expect(addButton).toBeInTheDocument()
  })
})