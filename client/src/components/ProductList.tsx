import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteProduct, getProducts } from '../services/api';
import { setLoading } from '../redux/slices/productSlice';
import { RootState } from '../redux/store';
import ProductForm from './ProductForm';

const ProductList: React.FC = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state: RootState) => state.products);
  const [showForm, setShowForm] = React.useState(false);
  const [editProduct, setEditProduct] = React.useState<Product | null>(null);

  useEffect(() => {
    dispatch(setLoading(true));
    getProducts().then((products) => {
      dispatch({ type: 'products/getProducts/fulfilled', payload: products });
    }).catch((err) => {
      dispatch({ type: 'products/getProducts/rejected', error: err });
    }).finally(() => {
      dispatch(setLoading(false));
    });
  }, [dispatch]);

  const handleDelete = async (id: number) => {
    dispatch(setLoading(true));
    await deleteProduct(id);
    dispatch({ type: 'products/deleteProduct/fulfilled', payload: id });
    dispatch(setLoading(false));
  };

  const handleEdit = (product: Product) => {
    setEditProduct(product);
    setShowForm(true);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <button onClick={() => { setEditProduct(null); setShowForm(true); }}>Add Product</button>
      {showForm && <ProductForm productToEdit={editProduct} onClose={() => setShowForm(false)} />}
      <ul>
        {items.map((product) => (
          <li key={product.id}>
            <img src={product.imageUrl} alt={product.name} width="100" />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <p>{product.description}</p>
            <button onClick={() => handleEdit(product)}>Edit</button>
            <button onClick={() => handleDelete(product.id!)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;