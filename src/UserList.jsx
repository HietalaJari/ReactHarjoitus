import { useState, useEffect} from 'react'
import './App.css'
import UserService from './services/User'
import UserAdd from './UserAdd'
import UserEdit from './UserEdit'

const UserList = ({setIsPositive, setShowMessage, setMessage}) => {

    //Komponentin tilan määritys
    const [users, setUsers] = useState([])
    const [lisäystila, setLisäystila] = useState(false)
    const [muokkaustila, setMuokkaustila] = useState(false)
    const [reload, reloadNow] = useState(false)
    const [muokattavaUser, setMuokattavaUser] = useState(false)
    const [search, setSearch] = useState("")

    useEffect(() => {
        UserService.getAll()
        .then(data => {
            setUsers(data)
        })
    } ,[lisäystila, reload, muokkaustila]
    )

    const handleSearchInputChange = (event) => {
        setSearch(event.target.value.toLowerCase())
    }

    const editUsers = (user) => {
        setMuokattavaUser(user)
        setMuokkaustila(true)
    }

    const deleteUser = (user) => {
    let vastaus = window.confirm(`Remove User ${user.firstName} ${user.lastName}`)

    if (vastaus === true) {
        UserService.remove(user.userId)
            .then(res => {
                if (res.status === 200) {
                    setMessage(`Successfully removed user ${user.firstName} ${user.lastName}`)
                    setIsPositive(true)
                    setShowMessage(true)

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

                setTimeout(() => {
                    setShowMessage(false)
                }, 6000)
            })
    }
}

  return (
    <>
        <h3><nobr>Users</nobr>

                {lisäystila && <UserAdd setLisäystila={setLisäystila} 
                setIsPositive={setIsPositive} setMessage={setMessage} setShowMessage={setShowMessage} />}

                {muokkaustila && <UserEdit
                setMuokkaustila={setMuokkaustila}
                setIsPositive={setIsPositive}
                setMessage={setMessage}
                setShowMessage={setShowMessage}
                muokattavaUser={muokattavaUser}
                />}

                {!lisäystila && !muokkaustila && <button className="nappi" onClick={() => setLisäystila(true)}>Add new</button>}</h3>

                {!lisäystila && !muokkaustila &&
                <input placeholder="Search by Last Name" value={search} onChange={handleSearchInputChange} />
                }

            {!lisäystila && !muokkaustila &&
            <table id="userTable">
                <thead>
                    <tr>
                        <th>Firstname</th>
                        <th>Lastname</th>
                        <th>Email</th>
                        <th>Accesslevel</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>

        
                {users && users.map(u =>
                {
                    const lowerCaseName = u.lastName.toLowerCase()
                    if (lowerCaseName.indexOf(search) > -1) {
                        return(
                            <tr key={u.userId}>
                                <td>{u.firstName}</td>
                                <td>{u.lastName}</td>
                                <td>{u.email}</td>
                                <td>{u.accesslevelId}</td>

                                <td>
                                    <button onClick={() => editUsers(u)}>Edit</button>
                                </td>

                                <td>
                                    <button onClick={() => deleteUser(u)}>Delete</button>
                                </td>
                            </tr>
                            
                                )
                            }
                        }
                    )
                }

                </tbody>

            </table>
            }
         </>
        )
    }

export default UserList