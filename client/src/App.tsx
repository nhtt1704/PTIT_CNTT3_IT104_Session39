import React from 'react';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import ProductList from './components/ProductList';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <div>
        <h1>Product Management</h1>
        <ProductList />
      </div>
    </Provider>
  );
};

export default App;