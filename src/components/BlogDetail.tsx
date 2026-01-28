import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../api/blogs";

export default function BlogDetail({ id }: any) {
  const { data } = useQuery({
    queryKey: ["blog", id],
    queryFn: () => getBlogById(id),
    enabled: !!id,
  });

  if (!data) return <p>Select a blog</p>;

  return (
    <div className="space-y-4">
      <img src={data.coverImage} className="rounded-lg w-full" />
      <h1 className="text-2xl font-bold">{data.title}</h1>
      <p className="text-sm text-muted-foreground">
        {data.category.join(", ")} | {data.date}
      </p>
      <p>{data.description}</p>
      <p>{data.content}</p>
    </div>
  );
}
