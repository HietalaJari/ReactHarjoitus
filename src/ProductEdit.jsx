import { useState } from 'react'
import './App.css'
import ProductService from './services/Products'

const ProductEdit = ({
  setMuokkaustila,
  setIsPositive,
  setShowMessage,
  setMessage,
  muokattavaProduct
}) => {

  const [newProductId] = useState(muokattavaProduct.productId)
  const [newProductName, setNewProductName] = useState(muokattavaProduct.productName)
  const [newSupplierId, setNewSupplierId] = useState(muokattavaProduct.supplierId)
  const [newCategoryId, setNewCategoryId] = useState(muokattavaProduct.categoryId)
  const [newQuantityPerUnit, setNewQuantityPerUnit] = useState(muokattavaProduct.quantityPerUnit)
  const [newUnitPrice, setNewUnitPrice] = useState(muokattavaProduct.unitPrice)
  const [newUnitsInStock, setNewUnitsInStock] = useState(muokattavaProduct.unitsInStock)
  const [newUnitsOnOrder, setNewUnitsOnOrder] = useState(muokattavaProduct.unitsOnOrder)
  const [newReorderLevel, setNewReorderLevel] = useState(muokattavaProduct.reorderLevel)
  const [newDiscontinued, setNewDiscontinued] = useState(muokattavaProduct.discontinued)

  const handleSubmit = (event) => {
    event.preventDefault()

    const newProduct = {
      productId: newProductId,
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

    ProductService.update(newProduct)
      .then(response => {
        if (response.status === 200) {
          setMessage("Edited Product: " + newProduct.productName)
          setIsPositive(true)
          setShowMessage(true)

          setTimeout(() => {
            setShowMessage(false)
          }, 5000)

          setMuokkaustila(false)
        }
      })
      .catch(error => {
        setMessage(error.message)
        setIsPositive(false)
        setShowMessage(true)

        setTimeout(() => {
          setShowMessage(false)
        }, 6000)
      })
  }

  return (
    <div id="edit">
      <h2>Product Edit</h2>

      <form onSubmit={handleSubmit}>

        <div>Product Id</div>
        <div>
          <input
            type="text"
            value={newProductId}
            disabled
          />
        </div>

        <div>Product Name</div>
        <div>
          <input
            type="text"
            value={newProductName}
            onChange={({ target }) => setNewProductName(target.value)}
          />
        </div>

        <div>Supplier ID</div>
        <div>
          <input
            type="number"
            value={newSupplierId}
            onChange={({ target }) => setNewSupplierId(target.value)}
          />
        </div>

        <div>Category ID</div>
        <div>
          <input
            type="number"
            value={newCategoryId}
            onChange={({ target }) => setNewCategoryId(target.value)}
          />
        </div>

        <div>Quantity per unit</div>
        <div>
          <input
            type="text"
            value={newQuantityPerUnit}
            onChange={({ target }) => setNewQuantityPerUnit(target.value)}
          />
        </div>

        <div>Unit price</div>
        <div>
          <input
            type="number"
            step="0.01"
            value={newUnitPrice}
            onChange={({ target }) => setNewUnitPrice(target.value)}
          />
        </div>

        <div>Units in stock</div>
        <div>
          <input
            type="number"
            value={newUnitsInStock}
            onChange={({ target }) => setNewUnitsInStock(target.value)}
          />
        </div>

        <div>Units on order</div>
        <div>
          <input
            type="number"
            value={newUnitsOnOrder}
            onChange={({ target }) => setNewUnitsOnOrder(target.value)}
          />
        </div>

        <div>Reorder level</div>
        <div>
          <input
            type="number"
            value={newReorderLevel}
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
          onClick={() => setMuokkaustila(false)}
        />

      </form>
    </div>
  )
}

export default ProductEdit