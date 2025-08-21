
import axios from 'axios';
import React, { useState } from 'react';

const AddProduct = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [rate, setRate] = useState("");
  const [count, setCount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("https://fakestoreapi.com/products", {
      title: title,
      price: price,
      image: image,
      rating: {
        rate: parseFloat(rate),
        count: parseInt(count)
      }
    })
    .then((response) => {
    const newProduct = {
    ...response.data,
    rating: { rate: parseFloat(rate), count: parseInt(count) }
  };
  console.log(newProduct); // includes rating now

      setTitle("");
      setPrice("");
      setImage("");
      setRate("");
      setCount("");
    })
    .catch((error) => {
      alert("Error creating product");
      console.error(error);
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ padding: "8px", width: "200px" }}
          /><br/>
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            style={{ padding: "8px", width: "200px" }}
          /><br/>
          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
            style={{ padding: "8px", width: "200px" }}
          /><br/>
          <input
            type="number"
            placeholder="Rating (rate)"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            required
            style={{ padding: "8px", width: "200px" }}
          /><br/>
          <input
            type="number"
            placeholder="Rating (count)"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            required
            style={{ padding: "8px", width: "200px" }}
          />
        </div>
        <button type="submit" style={{ padding: "8px 16px" }}>Submit</button>
      </form>
    </div>
  );
};

export default AddProduct;
