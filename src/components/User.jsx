import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function User() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://dummyjson.com/user/${id}`).then((res) => {
      setData(res.data);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <h1>{id}</h1>
      {loading || data === null ? (
        <div className="size-5 border-2 rounded-md border-yellow-300 animate-spin" />
      ) : (
        <ul>
          <li>
            Name: {data.firstName} {data.lastName}
          </li>
          <li>Age: {data.age}</li>
          <li>Gender: {data.gender}</li>
          <li>Email: {data.email}</li>
          <img src={data.image} alt="" srcset="" />
        </ul>
      )}
    </div>
  );
}
