import { useState } from "react";

export default function UserForm({onSubmit}) {
  // const [loading , setLoading] = useState()
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    mobile_number: "",
    password: "",
    aadhar_number: "",
  });
  // console.log(form);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    // axios.post('/', form)
    setForm({
      fullname: "",
      email: "",
      mobile_number: "",
      password: "",
      aadhar_number: "",
    });
  };
  

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="fullname"
        placeholder="fullname"
        value={form.fullname}
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <input
        name="mobile_number"
        placeholder="mobile_number"
        value={form.mobile_number}
        onChange={handleChange}
      />
      <input
        name="password"
        placeholder="password"
        value={form.password}
        onChange={handleChange}
      />
      <input
        name="aadhar_number"
        placeholder="aadhar_number"
        value={form.aadhar_number}
        onChange={handleChange}
      />
      <button type="submit">Register</button>
    </form>
  );
}
