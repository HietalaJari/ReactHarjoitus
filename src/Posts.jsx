import { useState, useEffect} from 'react'
import './App.css'

const Posts = () => {

    //Komponentin tilan määritys
    const[posts, setPosts] = useState([])

    useEffect(() => {
      fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json()) //Muuttaa json datan Javascriptiksi
      .then(oliot => setPosts(oliot))
    } ,[]
    )

  return (
    <>
        <h2>Post from typicode</h2>
      
      {
        posts && posts.map(p =>
          <div className='postit' key={p.id}>
          <h2>{p.title}</h2>
          <p>{p.body}</p>
          </div>
        )
      }


    </>
  )
}

export default Posts