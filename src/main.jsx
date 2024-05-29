import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import './index.css';
import messagesReducer from './reducers/messagesReducer.js';
import notificationReducer from './reducers/notificationReducer.js';
import tripNotificationReducer from './reducers/tripNotification.reducer.js';
import userReducer from './reducers/userReducer.js';
import ordersReducer from './reducers/ordersReducer.js';
import tripsReducer from './reducers/tripsReducer.js';
import ridesReducer from "./reducers/ridesReducer.js";
import landmarksReducer from './reducers/landmarksReducer.js';
import loaderReducer from './reducers/loaderReducer.js';
import chatReducer from './reducers/chatReducer.js';
// import FirstPage from './components/FirstPage.jsx';

const store = configureStore({
  reducer: {
    messages: messagesReducer,
    chat: chatReducer,
    notification: notificationReducer,
    tripNotification: tripNotificationReducer,
    user: userReducer,
    orders: ordersReducer,
    trips: tripsReducer,
    rides: ridesReducer,
    landmarks: landmarksReducer,
    loader: loaderReducer,
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </React.StrictMode>
);
