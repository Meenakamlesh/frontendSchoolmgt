import { useEffect, useState } from "react";
import axios from "axios";

function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/schools").then(res => setSchools(res.data));
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4">
      {schools.map((school) => (
        <div key={school.id} className="border p-4">
          <h2>{school.name}</h2>
          <p>{school.address}, {school.city}</p>
        </div>
      ))}
    </div>
  );
}

export default ShowSchools;
