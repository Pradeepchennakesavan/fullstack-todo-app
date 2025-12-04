import React, { useContext } from 'react'
import Header from '../components/Header';
import SearchItem from '../components/SearchItem';
import AddItem from '../components/AddItem';
import Content from '../components/Content';
import Footer from '../components/Footer';
import { useState, useEffect } from 'react';
import api from '../apiRequest';
import { AuthContext } from '../context/AuthProvider';

const Dashboard = () => {
    const [items, setItems] = useState([]);
    const [newItem, setNewItem] = useState('');
    const [search, setSearch] = useState('');
    const [fetchError, setFetchError] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const  [user, setUser] = useState({})
    const {getUser} = useContext(AuthContext);

  useEffect(() => {
  const fetchItems = async () => {
    try {
      const response = await api.get('/tasks/');
      setItems(response.data);

      const u = await getUser();
      console.log(u)
      setUser(u);

      setFetchError(null);
    } catch (err) {
      setFetchError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  fetchItems();
  }, []);


  const addItem = async (item) => {
    const id = items.length ? (items[items.length-1].id+1) : 1
    const myNewItem = {id: id, checked: false, item };
    const listItems = [...items, myNewItem];
    setItems(listItems);

    const result = await api.post('/add-task/', myNewItem)
    if (result) setFetchError(result.message);
  }

  const handleCheck = async (id) => {
    const listItems = items.map((item) => item.id === id ? { ...item, checked: !item.checked } : item);
    setItems(listItems);

    const myItem = listItems.filter((item) => item.id === id);
    console.log(myItem)
    
    const result = await api.patch(`/update/${id}/`, { checked: myItem[0].checked });
    if (result) setFetchError(result.message);
  }

  const handleDelete = async (id) => {
    const listItems = items.filter((item) => item.id !== id);
    setItems(listItems);

    const result = await api.delete(`/delete/${id}/`);
    if (result) setFetchError(result.message);  
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newItem) return;
    addItem(newItem);
    setNewItem('');
  }


  return (
    
  <div className="min-h-screen bg-gray-100 flex flex-col items-center px-4">
  <div className="w-full max-w-xl mt-10 mb-20 bg-white rounded-xl shadow-lg p-6">
    <Header title="TO DO LIST" />
      <h2 className="text-xl font-bold p-4">
          Welcome, {user?.username} 👋
      </h2>

      <AddItem
        newItem={newItem}
        setNewItem={setNewItem}
        handleSubmit={handleSubmit}
      />
      <SearchItem
        search={search}
        setSearch={setSearch}
      />
      <main>
        {isLoading && <p>Loading Items...</p>}
        {fetchError && <p style={{ color: "red" }}>{`Error: ${fetchError}`}</p>}
        {!fetchError && !isLoading && <Content
          items={items.filter(item => ((item.item).toLowerCase()).includes(search.toLowerCase()))}
          handleCheck={handleCheck}
          handleDelete={handleDelete}
        />}
      </main>
      <Footer length={items.length} />
  </div>
  </div>
  )
}

export default Dashboard
