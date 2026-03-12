/* eslint-disable react-refresh/only-export-components */
import { Link, useLoaderData } from "react-router";
import Component1 from "./test/Component1";
import { createContext } from "react";

const name = "Rahim";

export const nameContext = createContext("");

function App() {
  const data = useLoaderData();

  return (
    <nameContext.Provider value={{ name }}>
      <ul className="flex justify-center items-center flex-col space-y-4">
        {data.posts.map((post) => (
          <div className="outline-1 outline-neutral-900">
            <Link to={`/user/${post.userId}`}>User: {post.userId}</Link>
            <li key={post.id}>{post.title}</li>
            <div className="text-sm text-gray-800">{post.body}</div>
          </div>
        ))}
        <Component1 />
      </ul>
    </nameContext.Provider>
  );
}

export default App;
