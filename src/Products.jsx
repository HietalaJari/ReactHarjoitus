import { useState, useEffect } from 'react'
import './App.css'
import ProductService from './services/Products'
import Product from './Product'
import ProductAdd from './ProductAdd'
import ProductEdit from './ProductEdit'

const Products = ({ setIsPositive, setShowMessage, setMessage }) => {

  // State
  const [products, setProducts] = useState([])
  const [showProducts, setShowProducts] = useState(false)
  const [reload, reloadNow] = useState(false)
  const [search, setSearch] = useState("")
  const [lisäystila, setLisäystila] = useState(false)
  const [muokkaustila, setMuokkaustila] = useState(false)
  const [muokattavaProduct, setMuokattavaProduct] = useState(null)

  // Hae tuotteet
  useEffect(() => {
    const token = localStorage.getItem('token')
    ProductService.setToken(token)

    ProductService.getAll()
    .then(data => {
    console.log("PRODUCT DATA:", data)

    if (Array.isArray(data)) {
      setProducts(data)
    } else {
      setProducts([])
    }
  })
      .catch(error => {
        setMessage(error.message || "Products could not be loaded")
        setIsPositive(false)
        setShowMessage(true)

        setTimeout(() => {
          setShowMessage(false)
        }, 5000)
      })

  }, [reload, lisäystila, muokkaustila])


  // Haku
  const handleSearchInputChange = (event) => {
    setShowProducts(true)
    setSearch(event.target.value.toLowerCase())
  }


  // Tuotteen muokkaustila päälle
  const editProduct = (product) => {
    setMuokattavaProduct(product)
    setMuokkaustila(true)
  }


  return (
    <>
      <h3>
        <nobr
          style={{ cursor: 'pointer' }}
          onClick={() => setShowProducts(!showProducts)}
        >
          Products
        </nobr>

        {!lisäystila &&
          <button
            className="nappi"
            onClick={() => setLisäystila(true)}
          >
            Add new
          </button>
        }
      </h3>


      {/* Uuden tuotteen lisäys */}
      {lisäystila &&
        <ProductAdd
          setLisäystila={setLisäystila}
          setIsPositive={setIsPositive}
          setMessage={setMessage}
          setShowMessage={setShowMessage}
        />
      }


      {/* Tuotteen muokkaus */}
      
      {muokkaustila &&
        <ProductEdit
          setMuokkaustila={setMuokkaustila}
          setIsPositive={setIsPositive}
          setMessage={setMessage}
          setShowMessage={setShowMessage}
          muokattavaProduct={muokattavaProduct}
        />
      }


      {/* Hakukenttä */}
      {!lisäystila && !muokkaustila &&
        <input
          placeholder="Search by product name"
          value={search}
          onChange={handleSearchInputChange}
        />
      }


      {/* Tuotteiden listaus */}
      {
        !lisäystila &&
        !muokkaustila &&
        showProducts &&
        Array.isArray(products) &&
        products.map(p => {

          const lowerCaseName = p.productName.toLowerCase()

          if (lowerCaseName.indexOf(search) > -1) {
            return (
              <Product
                key={p.productId}
                product={p}
                reloadNow={reloadNow}
                reload={reload}
                setIsPositive={setIsPositive}
                setShowMessage={setShowMessage}
                setMessage={setMessage}
                editProduct={editProduct}
              />
            )
          }

          return null
        })
      }

    </>
  )
}

export default Products