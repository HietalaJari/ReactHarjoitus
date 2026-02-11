import { useState, useEffect} from 'react'
import './App.css'

const Posts = () => {

    //Komponentin tilan määritys
    const[posts, setPosts] = useState([])
    const[showPosts, setShowPosts] = useState(false)

    useEffect(() => {
      fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json()) //Muuttaa json datan Javascriptiksi
      .then(oliot => setPosts(oliot))
    } ,[]
    )

  return (
    <>
        <h2 onClick={() => setShowPosts(!showPosts)}>Post from typicode</h2>
      
      {
        showPosts && posts && posts.map(p =>
          <div className='posts' key={p.id}>
          <h4>{p.title}</h4>
          <p>{p.body}</p>
          </div>
        )
      }


    </>
  )
}

export default Posts