import { useState } from 'react'
import './App.css'
import ProductService from './services/Products'

// Props on nimeltään product
const Product = ({ product, editProduct, setIsPositive, setShowMessage, setMessage, reload, reloadNow }) => {

  // Komponentin tila
  const [showDetails, setShowDetails] = useState(false)

  const deleteProduct = (product) => {

    let vastaus = window.confirm(`Remove Product ${product.productName}`)

    if (vastaus === true) {

      ProductService.remove(product.productId)
        .then(res => {

          if (res.status === 200) {

            setMessage(`Successfully removed product ${product.productName}`)
            setIsPositive(true)
            setShowMessage(true)
            window.scrollBy(0, -10000)

            setTimeout(() => {
              setShowMessage(false)
            }, 5000)

            reloadNow(!reload)
          }
        })
        .catch(error => {

          setMessage(error.message || "Delete failed")
          setIsPositive(false)
          setShowMessage(true)
          window.scrollBy(0, -10000)

          setTimeout(() => {
            setShowMessage(false)
          }, 6000)
        })

    } else {

      setMessage("Deletion cancelled.")
      setIsPositive(true)
      setShowMessage(true)

      setTimeout(() => {
        setShowMessage(false)
      }, 5000)
    }
  }

  return (
    <div className='customerDiv'>

      <h4 onClick={() => setShowDetails(!showDetails)}>
        {product.productName}
      </h4>

      {showDetails &&
        <div className='customerDetails'>

          <h3>{product.productName}</h3>

          <table>
            <thead>
              <tr>
                <th>Price</th>
                <th>In stock</th>
                <th>Supplier</th>
                <th>Category</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>{product.unitPrice} €</td>
                <td>{product.unitsInStock}</td>
                <td>{product.supplierId}</td>
                <td>{product.categoryId}</td>
              </tr>

              <tr>
                <th>
                  <button onClick={() => deleteProduct(product)}>
                    Delete
                  </button>
                </th>

                <th>
                  <button onClick={() => editProduct(product)}>
                    Edit
                  </button>
                </th>
              </tr>

            </tbody>
          </table>

        </div>}
    </div>
  )
}

export default Product