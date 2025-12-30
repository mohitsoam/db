import { useState, useEffect } from 'react'
import api from '../api/client'

interface Tag {
  id: string
  name: string
  userId: string
  createdAt?: Date
}

export default function Tags() {
  const [tags, setTags] = useState<Tag[]>([])
  const [users, setUsers] = useState<Array<{ id: string; email: string }>>([])
  const [loading, setLoading] = useState(true)
  const [editingTag, setEditingTag] = useState<Tag | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    userId: '',
  })

  useEffect(() => {
    fetchTags()
    fetchUsers()
  }, [])

  const fetchTags = async () => {
    try {
      const response = await api.get('/tags')
      setTags(response.data)
    } catch (error) {
      console.error('Error fetching tags:', error)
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
      if (editingTag) {
        await api.put(`/tags/${editingTag.id}`, formData)
      } else {
        await api.post('/tags', formData)
      }
      setFormData({ name: '', userId: users[0]?.id || '' })
      setEditingTag(null)
      fetchTags()
    } catch (error) {
      console.error('Error saving tag:', error)
    }
  }

  const handleEdit = (tag: Tag) => {
    setEditingTag(tag)
    setFormData({
      name: tag.name,
      userId: tag.userId,
    })
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this tag?')) return
    try {
      await api.delete(`/tags/${id}`)
      fetchTags()
    } catch (error) {
      console.error('Error deleting tag:', error)
    }
  }

  const handleCancel = () => {
    setEditingTag(null)
    setFormData({ name: '', userId: users[0]?.id || '' })
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <div className="card">
        <h2>{editingTag ? 'Edit Tag' : 'Create New Tag'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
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
          <div className="button-group">
            <button type="submit" className="btn-primary">
              {editingTag ? 'Update' : 'Create'}
            </button>
            {editingTag && (
              <button type="button" onClick={handleCancel} className="btn-secondary">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <h2>Tags List</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>User ID</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tags.map((tag) => (
              <tr key={tag.id}>
                <td>{tag.id}</td>
                <td>{tag.name}</td>
                <td>{tag.userId}</td>
                <td>
                  <button onClick={() => handleEdit(tag)} className="btn-secondary" style={{ marginRight: '0.5rem' }}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(tag.id)} className="btn-danger">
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

