import { useState } from 'react'
import Users from './components/Users'
import Bookmarks from './components/Bookmarks'
import Tags from './components/Tags'
import Lists from './components/Lists'
import './App.css'

type Tab = 'users' | 'bookmarks' | 'tags' | 'lists'

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('users')

  return (
    <div className="container">
      <h1>Database CRUD Application</h1>
      
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={`tab ${activeTab === 'bookmarks' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookmarks')}
        >
          Bookmarks
        </button>
        <button
          className={`tab ${activeTab === 'tags' ? 'active' : ''}`}
          onClick={() => setActiveTab('tags')}
        >
          Tags
        </button>
        <button
          className={`tab ${activeTab === 'lists' ? 'active' : ''}`}
          onClick={() => setActiveTab('lists')}
        >
          Lists
        </button>
      </div>

      {activeTab === 'users' && <Users />}
      {activeTab === 'bookmarks' && <Bookmarks />}
      {activeTab === 'tags' && <Tags />}
      {activeTab === 'lists' && <Lists />}
    </div>
  )
}

export default App

