import { Card } from "./ui/card";

export default function BlogCard({ blog, onClick }: any) {
  return (
    <Card onClick={onClick}>
      <small>{blog.category.join(", ")} | {blog.date}</small>
      <h3>{blog.title}</h3>
      <p>{blog.description}</p>
    </Card>
  );
}
