import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "../api/blogs";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export default function CreateBlog() {
  const qc = useQueryClient();

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["blogs"] }),
  });

  const submit = (e: any) => {
    e.preventDefault();
    mutation.mutate({
      title: e.target.title.value,
      description: e.target.description.value,
      content: e.target.content.value,
      category: ["TECH"],
      date: new Date().toISOString().split("T")[0],
      coverImage:
        "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
    });
    e.target.reset();
  };

  return (
    <form onSubmit={submit}>
      <Input name="title" placeholder="Title" />
      <Input name="description" placeholder="Description" />
      <Input name="content" placeholder="Content" />
      <Button>Create Blog</Button>
    </form>
  );
}
