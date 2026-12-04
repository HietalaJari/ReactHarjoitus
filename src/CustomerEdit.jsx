import { useState } from 'react'
import './App.css'
import CustomerService from './services/Customer'


const CustomerEdit = ({setMuokkaustila, setIsPositive, setShowMessage, setMessage, muokattavaCustomer}) => {

    //Komponentin tilan määritys
const [newCustomerId, setNewCustomerId] = useState(muokattavaCustomer.customerId)
const [newCompanyName, setNewCompanyName] = useState(muokattavaCustomer.companyName)
const [newContactName, setNewContactName] = useState(muokattavaCustomer.contactName)
const [newContactTitle, setNewContactTitle] = useState(muokattavaCustomer.contactTitle)

const [newCountry, setNewCountry] = useState(muokattavaCustomer.country)
const [newAddress, setNewAddress] = useState(muokattavaCustomer.address)
const [newCity, setNewCity] = useState(muokattavaCustomer.city)

const [newPostalCode, setNewPostalCode] = useState(muokattavaCustomer.postalCode)
const [newPhone, setNewPhone] = useState(muokattavaCustomer.phone)
const [newFax, setNewFax] = useState(muokattavaCustomer.fax)


const handleSubmit = (event) => {
      event.preventDefault()
      var newCustomer = {
        customerId: newCustomerId,
        companyName: newCompanyName,
        contactName: newContactName,
        contactTitle: newContactTitle,
        country: newCountry,
        address: newAddress,
        city: newCity,
        postalCode: newPostalCode,
        phone: newPhone,
        fax: newFax
      }
      
     CustomerService.update(newCustomer)
    .then(response => {
      if (response.status === 200) {
        setMessage("Edited Customer: " + newCustomer.companyName)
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
       <h2>Customer Edit</h2> 

       <form onSubmit={handleSubmit}>
        <div>Customer Id</div>
        <div><input type='text' value={newCustomerId} disabled /></div>
        <div>Company Name</div>
        <div><input type='text' value={newCompanyName} onChange={({ target }) => setNewCompanyName(target.value)} placeholder='Company Name' /></div>
        <div>Contact Name</div>
        <div><input type='text' value={newContactName} onChange={({ target }) => setNewContactName(target.value)} placeholder='Contact Name' /></div>
        <div>Contact Title</div>
        <div><input type='text' value={newContactTitle} onChange={({ target }) => setNewContactTitle(target.value)} placeholder='Contact Title '/></div>
        <div>Country</div>
        <div><input type='text' value={newCountry} onChange={({ target }) => setNewCountry(target.value)} placeholder='Country' /></div>
        <div>Address</div>
        <div><input type='text' value={newAddress} onChange={({ target }) => setNewAddress(target.value)} placeholder='Address' /></div>
        <div>City</div>
        <div><input type='text' value={newCity} onChange={({ target }) => setNewCity(target.value)} placeholder='City' /></div>
        <div>PostalCode</div>
        <div><input type='text' value={newPostalCode} onChange={({ target }) => setNewPostalCode(target.value)} placeholder='PostalCode' /></div>
        <div>Phone</div>
        <div><input type='text' value={newPhone} onChange={({ target }) => setNewPhone(target.value)} placeholder='Phone' /></div>
        <div>Fax</div>
        <div><input type='text' value={newFax} onChange={({ target }) => setNewFax(target.value)} placeholder='Fax' /></div>

        <input type='submit' value='save'/>
        <input type='button' value='back' onClick={() => setMuokkaustila(false)}/>
       
       </form>
    </div>
  )
}

export default CustomerEdit