import { NavLink } from "react-router";

export default function Header() {
  return (
    <ul className="flex justify-center items-center space-x-4 [&_a.active]:text-purple-700 py-3.5">
      <NavLink to={"about"} className="text-2xl underline">
        About
      </NavLink>
      <NavLink to={"post"} className="text-2xl underline">
        Post
      </NavLink>
      <NavLink to={"user"} className="text-2xl underline">
        User
      </NavLink>
      <NavLink to={"search"} className="text-2xl underline">
        Search
      </NavLink>
      <NavLink to={"login"} className="text-2xl underline">
        Login
      </NavLink>
    </ul>
  );
}
