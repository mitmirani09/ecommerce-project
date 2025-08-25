import { render, screen } from '@testing-library/react'
import { ProductGrid } from '../ProductGrid'
import { Product } from '@/types/product'

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Nike Air Max 90',
    price: '120.00',
    description: 'Classic Nike sneakers',
    imageUrl: 'https://example.com/nike-air-max-90.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Nike React Infinity',
    price: '160.00',
    description: 'Running shoes with React foam',
    imageUrl: 'https://example.com/nike-react-infinity.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
]

describe('ProductGrid', () => {
  it('renders all products', () => {
    render(<ProductGrid products={mockProducts} />)
    
    expect(screen.getByText('Nike Air Max 90')).toBeInTheDocument()
    expect(screen.getByText('Nike React Infinity')).toBeInTheDocument()
  })

  it('shows loading state with skeleton cards', () => {
    render(<ProductGrid products={[]} loading={true} />)
    
    // Check for skeleton loading cards (should have animate-pulse class)
    const skeletonCards = document.querySelectorAll('.animate-pulse')
    expect(skeletonCards.length).toBeGreaterThan(0)
  })

  it('shows empty state when no products', () => {
    render(<ProductGrid products={[]} loading={false} />)
    
    expect(screen.getByText('No products found')).toBeInTheDocument()
  })

  it('applies correct grid layout classes', () => {
    const { container } = render(<ProductGrid products={mockProducts} />)
    
    const gridElement = container.querySelector('.grid')
    expect(gridElement).toHaveClass('grid-cols-1', 'sm:grid-cols-2', 'md:grid-cols-3', 'lg:grid-cols-4')
  })
})