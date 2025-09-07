import React, { useState } from 'react';

const CreditForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    name: '',
    income: '',
    creditHistory: '',
    debt: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="credit-form">
      <h2>Credit Assessment</h2>
      <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
      <input type="number" name="income" placeholder="Annual Income ($)" onChange={handleChange} required />
      <input type="number" name="creditHistory" placeholder="Credit History (Years)" onChange={handleChange} required />
      <input type="number" name="debt" placeholder="Current Debt ($)" onChange={handleChange} required />
      <button type="submit">Assess</button>
    </form>
  );
};

export default CreditForm;
