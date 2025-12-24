import { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/test")
      .then(res => setMsg(res.data.message))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1>MERN Ecommerce</h1>
      <p>{msg}</p>
    </div>
  );
};

export default Home;
