import { useEffect, useState } from 'react'
import axios from 'axios'

import './MainList.css'

const MainList = () => {
  const [posts, setPosts] = useState([])
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [loading, setLoading] = useState(false)
  const [sending, setSending] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const getPosts = async () => {
      setLoading(true)

      try {
        const res = await axios.get('https://dummyjson.com/posts')
        setPosts(res.data.posts)
      } catch {
        setMessage('Не удалось загрузить посты')
      } finally {
        setLoading(false)
      }
    }

    getPosts()
  }, [])

  const addPost = async (event) => {
    event.preventDefault()

    if (title.trim() === '' || body.trim() === '') {
      setMessage('Заполните все поля')
      return
    }

    setSending(true)
    setMessage('')

    try {
      const res = await axios.post('https://dummyjson.com/posts/add', { title, body, userId: 1,})

      setPosts([res.data, ...posts])
      setTitle('')
      setBody('')
      alert('Пост успешно добавлен')
    } catch {
      setMessage('Не удалось добавить пост')
    } finally {
      setSending(false)
    }
  }

  const deletePost = (id) => {
    const filteredPosts = posts.filter((post) => post.id !== id)
    setPosts(filteredPosts)
  }

  return (
    <div className="main-list">
      <h1>Posts</h1>
      <form className="post-form" onSubmit={addPost}>
        <input
          type="text"
          placeholder="Заголовок"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <input
          type="text"
          placeholder="Текст поста"
          value={body}
          onChange={(event) => setBody(event.target.value)}
        />
        <button disabled={sending}>{sending ? 'Отправка...' : 'Добавить пост'}</button>
      </form>

      {message && <p className="message">{message}</p>}
      {loading && <p>Loading...</p>}

      <div className="posts">
        {posts.map((post) => (
          <div className="post" key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <button onClick={() => deletePost(post.id)}>Удалить</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MainList
