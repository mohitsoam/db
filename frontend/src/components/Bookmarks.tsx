import { useState, useEffect } from 'react'
import api from '../api/client'

interface Bookmark {
  id: string
  title?: string | null
  userId: string
  archived: boolean
  favourited: boolean
  type: string
  createdAt?: Date
  modifiedAt?: Date
}

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [users, setUsers] = useState<Array<{ id: string; email: string }>>([])
  const [loading, setLoading] = useState(true)
  const [editingBookmark, setEditingBookmark] = useState<Bookmark | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    userId: '',
    archived: false,
    favourited: false,
    type: 'link' as 'link' | 'text' | 'asset',
  })

  useEffect(() => {
    fetchBookmarks()
    fetchUsers()
  }, [])

  const fetchBookmarks = async () => {
    try {
      const response = await api.get('/bookmarks')
      setBookmarks(response.data)
    } catch (error) {
      console.error('Error fetching bookmarks:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users')
      setUsers(response.data)
      if (response.data.length > 0 && !formData.userId) {
        setFormData({ ...formData, userId: response.data[0].id })
      }
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editingBookmark) {
        await api.put(`/bookmarks/${editingBookmark.id}`, formData)
      } else {
        await api.post('/bookmarks', formData)
      }
      setFormData({ title: '', userId: users[0]?.id || '', archived: false, favourited: false, type: 'link' })
      setEditingBookmark(null)
      fetchBookmarks()
    } catch (error) {
      console.error('Error saving bookmark:', error)
    }
  }

  const handleEdit = (bookmark: Bookmark) => {
    setEditingBookmark(bookmark)
    setFormData({
      title: bookmark.title || '',
      userId: bookmark.userId,
      archived: bookmark.archived,
      favourited: bookmark.favourited,
      type: bookmark.type as 'link' | 'text' | 'asset',
    })
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this bookmark?')) return
    try {
      await api.delete(`/bookmarks/${id}`)
      fetchBookmarks()
    } catch (error) {
      console.error('Error deleting bookmark:', error)
    }
  }

  const handleCancel = () => {
    setEditingBookmark(null)
    setFormData({ title: '', userId: users[0]?.id || '', archived: false, favourited: false, type: 'link' })
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <div className="card">
        <h2>{editingBookmark ? 'Edit Bookmark' : 'Create New Bookmark'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title:</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>User:</label>
            <select
              value={formData.userId}
              onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
              required
            >
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.email}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Type:</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as 'link' | 'text' | 'asset' })}
            >
              <option value="link">Link</option>
              <option value="text">Text</option>
              <option value="asset">Asset</option>
            </select>
          </div>
          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={formData.archived}
                onChange={(e) => setFormData({ ...formData, archived: e.target.checked })}
              />
              Archived
            </label>
          </div>
          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={formData.favourited}
                onChange={(e) => setFormData({ ...formData, favourited: e.target.checked })}
              />
              Favourited
            </label>
          </div>
          <div className="button-group">
            <button type="submit" className="btn-primary">
              {editingBookmark ? 'Update' : 'Create'}
            </button>
            {editingBookmark && (
              <button type="button" onClick={handleCancel} className="btn-secondary">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <h2>Bookmarks List</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>User ID</th>
              <th>Type</th>
              <th>Archived</th>
              <th>Favourited</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookmarks.map((bookmark) => (
              <tr key={bookmark.id}>
                <td>{bookmark.id}</td>
                <td>{bookmark.title || '-'}</td>
                <td>{bookmark.userId}</td>
                <td>{bookmark.type}</td>
                <td>{bookmark.archived ? 'Yes' : 'No'}</td>
                <td>{bookmark.favourited ? 'Yes' : 'No'}</td>
                <td>
                  <button onClick={() => handleEdit(bookmark)} className="btn-secondary" style={{ marginRight: '0.5rem' }}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(bookmark.id)} className="btn-danger">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

