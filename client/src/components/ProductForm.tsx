import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct, updateProduct, uploadImage } from '../services/api';
import { setLoading } from '../redux/slices/productSlice';
import { RootState } from '../redux/store';

interface ProductFormProps {
  productToEdit?: Product | null;
  onClose: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ productToEdit, onClose }) => {
  const [product, setProduct] = useState<Product>({
    name: productToEdit?.name || '',
    price: productToEdit?.price || '',
    description: productToEdit?.description || '',
    imageUrl: productToEdit?.imageUrl || '',
  });
  const dispatch = useDispatch();
  const { loading } = useSelector((state: RootState) => state.products);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      dispatch(setLoading(true));
      const imageUrl = await uploadImage(file);
      setProduct((prev) => ({ ...prev, imageUrl }));
      dispatch(setLoading(false));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    dispatch(setLoading(true));
    try {
      if (productToEdit?.id) {
        await updateProduct(productToEdit.id, product);
      } else {
        await addProduct(product);
      }
      onClose();
    } catch (error) {
      console.error('Error submitting product:', error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="name" value={product.name} onChange={handleChange} placeholder="Name" required />
      <input type="text" name="price" value={product.price} onChange={handleChange} placeholder="Price" required />
      <textarea name="description" value={product.description} onChange={handleChange} placeholder="Description" />
      <input type="file" onChange={handleImageUpload} />
      {product.imageUrl && <img src={product.imageUrl} alt="Preview" width="100" />}
      <button type="submit" disabled={loading}>
        {loading ? 'Loading...' : productToEdit ? 'Update' : 'Add'}
      </button>
      <button type="button" onClick={onClose}>Cancel</button>
    </form>
  );
};

export default ProductForm;