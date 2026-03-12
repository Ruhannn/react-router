import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col min-h-screen space-y-5">
      <h1>Page Not Found</h1>
      <Link to={"/"}>Go Home</Link>
    </div>
  );
}
