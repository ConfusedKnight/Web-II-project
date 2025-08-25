import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {BrowserRouter, RouterProvider, Routes, Route, createBrowserRouter} from 'react-router'
import Forum from './pages/forum.jsx';
import AddComments from './pages/addcomments.jsx';

import { Provider } from 'react-redux';
import store from './store.js';

createRoot(document.getElementById('root')).render(
  <Provider store = {store}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
        </Route>
        <Route path="profile" element={<Forum />}>
        </Route>
        <Route path="new" element={<AddComments/>}/>
      </Routes>
    </BrowserRouter>
  </Provider>
)
