import { useState } from 'react'
import './App.css'
import UserService from './services/User'

const UserEdit = ({
    setMuokkaustila,
    setIsPositive,
    setShowMessage,
    setMessage,
    muokattavaUser
}) => {

    const [newUserId] = useState(muokattavaUser.userId)
    const [newFirstname, setNewFirstname] = useState(muokattavaUser.firstName)
    const [newLastname, setNewLastname] = useState(muokattavaUser.lastName)
    const [newEmail, setNewEmail] = useState(muokattavaUser.email)
    const [newUsername, setNewUsername] = useState(muokattavaUser.userName)
    const [newAccesslevelId, setNewAccesslevelId] = useState(muokattavaUser.accesslevelId)

    const handleSubmit = (event) => {
        event.preventDefault()

        const newUser = {
            userId: newUserId,
            firstName: newFirstname,
            lastName: newLastname,
            email: newEmail,
            userName: newUsername,
            accesslevelId: parseInt(newAccesslevelId)
        }

        UserService.update(newUser)
            .then(response => {
                if (response.status === 200) {
                    setMessage("Edited User: " + newUser.firstName + " " + newUser.lastName)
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
            <h2>User Edit</h2>

            <form onSubmit={handleSubmit}>

                <div>User Id</div>
                <div>
                    <input type="text" value={newUserId} disabled />
                </div>

                <div>First name</div>
                <div>
                    <input
                        type="text"
                        value={newFirstname}
                        onChange={({ target }) => setNewFirstname(target.value)}
                    />
                </div>

                <div>Last name</div>
                <div>
                    <input
                        type="text"
                        value={newLastname}
                        onChange={({ target }) => setNewLastname(target.value)}
                    />
                </div>

                <div>Email</div>
                <div>
                    <input
                        type="email"
                        value={newEmail}
                        onChange={({ target }) => setNewEmail(target.value)}
                    />
                </div>

                <div>Username</div>
                <div>
                    <input
                        type="text"
                        value={newUsername}
                        onChange={({ target }) => setNewUsername(target.value)}
                    />
                </div>

                <div>Access level</div>
                <div>
                    <input
                        type="number"
                        value={newAccesslevelId}
                        onChange={({ target }) => setNewAccesslevelId(target.value)}
                    />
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

export default UserEdit