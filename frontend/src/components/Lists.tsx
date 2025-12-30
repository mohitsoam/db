import { useState, useEffect } from 'react'
import api from '../api/client'

interface List {
  id: string
  name: string
  description?: string | null
  icon: string
  userId: string
  type: 'manual' | 'smart'
  createdAt?: Date
}

export default function Lists() {
  const [lists, setLists] = useState<List[]>([])
  const [users, setUsers] = useState<Array<{ id: string; email: string }>>([])
  const [loading, setLoading] = useState(true)
  const [editingList, setEditingList] = useState<List | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: '📁',
    userId: '',
    type: 'manual' as 'manual' | 'smart',
  })

  useEffect(() => {
    fetchLists()
    fetchUsers()
  }, [])

  const fetchLists = async () => {
    try {
      const response = await api.get('/lists')
      setLists(response.data)
    } catch (error) {
      console.error('Error fetching lists:', error)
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
      if (editingList) {
        await api.put(`/lists/${editingList.id}`, formData)
      } else {
        await api.post('/lists', formData)
      }
      setFormData({ name: '', description: '', icon: '📁', userId: users[0]?.id || '', type: 'manual' })
      setEditingList(null)
      fetchLists()
    } catch (error) {
      console.error('Error saving list:', error)
    }
  }

  const handleEdit = (list: List) => {
    setEditingList(list)
    setFormData({
      name: list.name,
      description: list.description || '',
      icon: list.icon,
      userId: list.userId,
      type: list.type,
    })
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this list?')) return
    try {
      await api.delete(`/lists/${id}`)
      fetchLists()
    } catch (error) {
      console.error('Error deleting list:', error)
    }
  }

  const handleCancel = () => {
    setEditingList(null)
    setFormData({ name: '', description: '', icon: '📁', userId: users[0]?.id || '', type: 'manual' })
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <div className="card">
        <h2>{editingList ? 'Edit List' : 'Create New List'}</h2>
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
            <label>Description:</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Icon:</label>
            <input
              type="text"
              value={formData.icon}
              onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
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
          <div className="form-group">
            <label>Type:</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as 'manual' | 'smart' })}
            >
              <option value="manual">Manual</option>
              <option value="smart">Smart</option>
            </select>
          </div>
          <div className="button-group">
            <button type="submit" className="btn-primary">
              {editingList ? 'Update' : 'Create'}
            </button>
            {editingList && (
              <button type="button" onClick={handleCancel} className="btn-secondary">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <h2>Lists</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Icon</th>
              <th>Description</th>
              <th>User ID</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {lists.map((list) => (
              <tr key={list.id}>
                <td>{list.id}</td>
                <td>{list.name}</td>
                <td>{list.icon}</td>
                <td>{list.description || '-'}</td>
                <td>{list.userId}</td>
                <td>{list.type}</td>
                <td>
                  <button onClick={() => handleEdit(list)} className="btn-secondary" style={{ marginRight: '0.5rem' }}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(list.id)} className="btn-danger">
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

