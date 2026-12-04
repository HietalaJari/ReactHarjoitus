import './App.css'
import React, { useState } from 'react'
import ProductService from './services/Products'

const ProductAdd = ({ setLisäystila, setIsPositive, setMessage, setShowMessage }) => {

  const [newProductName, setNewProductName] = useState('')
  const [newSupplierId, setNewSupplierId] = useState(1)
  const [newCategoryId, setNewCategoryId] = useState(1)
  const [newQuantityPerUnit, setNewQuantityPerUnit] = useState('')
  const [newUnitPrice, setNewUnitPrice] = useState(0)
  const [newUnitsInStock, setNewUnitsInStock] = useState(0)
  const [newUnitsOnOrder, setNewUnitsOnOrder] = useState(0)
  const [newReorderLevel, setNewReorderLevel] = useState(0)
  const [newDiscontinued, setNewDiscontinued] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()

    const newProduct = {
      productName: newProductName,
      supplierId: parseInt(newSupplierId),
      categoryId: parseInt(newCategoryId),
      quantityPerUnit: newQuantityPerUnit,
      unitPrice: parseFloat(newUnitPrice),
      unitsInStock: parseInt(newUnitsInStock),
      unitsOnOrder: parseInt(newUnitsOnOrder),
      reorderLevel: parseInt(newReorderLevel),
      discontinued: newDiscontinued
    }

    console.log(newProduct)

    ProductService.create(newProduct)
      .then(response => {

        setMessage(`Added new product: ${newProduct.productName}`)
        setIsPositive(true)
        setShowMessage(true)

        setTimeout(() => {
          setShowMessage(false)
        }, 5000)

        setLisäystila(false)
      })
      .catch(error => {

        setMessage(error.message || "Something went wrong")
        setIsPositive(false)
        setShowMessage(true)

        setTimeout(() => {
          setShowMessage(false)
        }, 6000)
      })
  }

  return (
    <div id="addNew">
      <h2>Product add</h2>

      <form onSubmit={handleSubmit}>

        <div>
          <input
            type="text"
            value={newProductName}
            placeholder="Product name"
            onChange={({ target }) => setNewProductName(target.value)}
            required
          />
        </div>

        <div>
          <input
            type="number"
            value={newSupplierId}
            placeholder="Supplier ID"
            onChange={({ target }) => setNewSupplierId(target.value)}
          />
        </div>

        <div>
          <input
            type="number"
            value={newCategoryId}
            placeholder="Category ID"
            onChange={({ target }) => setNewCategoryId(target.value)}
          />
        </div>

        <div>
          <input
            type="text"
            value={newQuantityPerUnit}
            placeholder="Quantity per unit"
            onChange={({ target }) => setNewQuantityPerUnit(target.value)}
          />
        </div>

        <div>
          <input
            type="number"
            step="0.01"
            value={newUnitPrice}
            placeholder="Unit price"
            onChange={({ target }) => setNewUnitPrice(target.value)}
          />
        </div>

        <div>
          <input
            type="number"
            value={newUnitsInStock}
            placeholder="Units in stock"
            onChange={({ target }) => setNewUnitsInStock(target.value)}
          />
        </div>

        <div>
          <input
            type="number"
            value={newUnitsOnOrder}
            placeholder="Units on order"
            onChange={({ target }) => setNewUnitsOnOrder(target.value)}
          />
        </div>

        <div>
          <input
            type="number"
            value={newReorderLevel}
            placeholder="Reorder level"
            onChange={({ target }) => setNewReorderLevel(target.value)}
          />
        </div>

        <div>
          <label>
            Discontinued
            <input
              type="checkbox"
              checked={newDiscontinued}
              onChange={({ target }) => setNewDiscontinued(target.checked)}
            />
          </label>
        </div>

        <input type="submit" value="save" />
        <input
          type="button"
          value="back"
          onClick={() => setLisäystila(false)}
        />

      </form>
    </div>
  )
}

export default ProductAdd