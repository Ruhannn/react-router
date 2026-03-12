import { useContext } from "react";
import { nameContext } from "../App";

export default function Component5() {
  const { name } = useContext(nameContext);
  return <div>Hello {name} </div>;
}
