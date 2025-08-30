import { useForm } from "react-hook-form";
import axios from "axios";

function AddSchool() {
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
  try {
    await axios.post("http://localhost:5000/api/schools", data, {
      headers: { "Content-Type": "application/json" }
    });
    alert("School added!");
  } catch (err) {
    console.error("Error:", err.response?.data || err.message);
  }
};


  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} placeholder="Name" required />
      <input {...register("address")} placeholder="Address" required />
      <input {...register("city")} placeholder="City" required />
      <input {...register("state")} placeholder="State" required />
      <input {...register("contact")} placeholder="Contact" type="number" required />
      <input {...register("email_id")} placeholder="Email" type="email" required />
      <button type="submit">Add School</button>
    </form>
  );
}

export default AddSchool;
