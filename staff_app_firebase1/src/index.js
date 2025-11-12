import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { UserProvider } from './context/Cont_U';
import { Staffprovider } from './context/Staff_context';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

    <BrowserRouter>
    <UserProvider>
    <Staffprovider>
     <App />
     </Staffprovider>
     </UserProvider>
    </BrowserRouter>
);


