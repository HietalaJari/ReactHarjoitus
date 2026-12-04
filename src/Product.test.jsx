import { render, screen } from '@testing-library/react'
import Product from './Product'
import userEvent from '@testing-library/user-event'

test('näyttää tuotteen nimen', () => {
  const product = {
    productId: 1,
    productName: 'Testituote',
  }

  render(<Product product={product} />)

  expect(screen.getByText('Testituote')).toBeTruthy()
})

test('avaa tuotteen tiedot nimeä painamalla', async () => {
  const product = {
    productId: 1,
    productName: 'Testituote',
    unitPrice: 12,
    unitsInStock: 5,
  }

  render(<Product product={product} />)

  await userEvent.click(screen.getByText('Testituote'))

  expect(screen.getByText('12 €')).toBeTruthy()
  expect(screen.getByText('5')).toBeTruthy()
})