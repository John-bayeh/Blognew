import React from 'react';
import ReactDOM from 'react-dom/client';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Home.jsx';
import Blog from './Blog.jsx'
import Contact from './Contact.jsx';
import Login from './Login.jsx'
import App from './App.jsx';
import DiscoverMore from './DiscoverMore.jsx';
import { BrowserRouter } from 'react-router-dom';
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <App/>
  </BrowserRouter>
)