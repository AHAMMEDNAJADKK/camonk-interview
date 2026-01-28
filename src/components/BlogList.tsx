import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "../api/blogs";

export default function BlogList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  if (isLoading) return <p>Loading blogs...</p>;
  if (error) return <p>Error loading blogs</p>;

  return (
    <div className="space-y-4">
      {data?.map((blog) => (
        <div key={blog.id} className="border p-4 rounded">
          <h2 className="font-bold text-lg">{blog.title}</h2>
          <p>{blog.description}</p>
        </div>
      ))}
    </div>
  );
}

