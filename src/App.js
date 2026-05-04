import './App.css';
import React, {useEffect, useState } from 'react';
import { useRoutes } from 'react-router-dom'
import ReadPosts from './pages/ReadPosts'
import CreatePost from './pages/CreatePost'
import EditPost from './pages/EditPost'
import CardDetails from './components/CardDetails'
import { Link } from 'react-router-dom'


const App = () => {
    const [userID, setUserID] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
      if (!localStorage.getItem('userID')) {
        const userID = Math.floor(Math.random() * 1000000);
        localStorage.setItem('userID', userID);
      }
      setUserID(localStorage.getItem('userID'));
    }, []);

  // Sets up routes
  let element = useRoutes([
    {
      path: "/",
      element: <ReadPosts searchTerm={searchTerm}/>
    },
    {
      path: "/edit/:id",
      element: <EditPost assigned_id = {userID}/>
    },
    {
      path: "/new",
      element: <CreatePost assigned_id = {userID}/>
    },
    {
      path: "/card/:id",
      element: <CardDetails assigned_id = {userID}/>
    }
  ]);

  return (

    <div className="App">

      <div className="topNav">
        <h1>FunnyHub</h1>
        <input type="text" placeholder="Search" onChange={e => setSearchTerm(e.target.value)} />
        <div className='Headbtns'>
        <Link to="/"><button>Home</button></Link>
        <Link to="/new"><button>Create New Post</button></Link>
        </div>
      </div>
      <div className='content'>
        {element}
      </div>
    </div>

  );
}

export default App;
