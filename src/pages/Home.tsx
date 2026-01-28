import { useState } from "react";
import BlogList from "../components/BlogList";
import BlogDetail from "../components/BlogDetail";
import CreateBlog from "../components/CreateBlog";

export default function Home() {
  const [id, setId] = useState<number>();

  return (
    <div className="grid md:grid-cols-3 gap-6 p-6">
      <div className="space-y-4">
        <CreateBlog />
        <BlogList onSelect={setId} />
      </div>

      <div className="md:col-span-2">
        <BlogDetail id={id} />
      </div>
    </div>
  );
}
