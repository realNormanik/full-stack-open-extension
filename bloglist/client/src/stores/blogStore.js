import { create } from "zustand";

import blogService from "../services/blogs";

const useBlogStore = create((set) => ({
  blogs: [],
  initialized: false,
  initializeBlogs: async () => {
    try {
      const blogs = await blogService.getAll();
      set({ blogs });
    } catch (error) {
      console.error(error);
    } finally {
      set({ initialized: true });
    };
  },
  createBlog: async (newBlog) => {
    const blog = await blogService.create(newBlog);
    set((state) => ({ blogs: state.blogs.concat(blog) }));
    return blog;
  },
  likeBlog: async (blog) => {
    const updated = await blogService.update({ ...blog, likes: blog.likes + 1 });
    set((state) => ({
      blogs: state.blogs.map((b) => (b.id === updated.id ? updated : b)),
    }));
  },
  addComment: async (id, comment) => {
    const updated = await blogService.addComment(id, comment);
    set((state) => ({
      blogs: state.blogs.map((b) => (b.id === updated.id ? updated : b)),
    }));
  },
  removeBlog: async (id) => {
    await blogService.remove(id);
    set((state) => ({ blogs: state.blogs.filter((b) => b.id !== id) }));
  },
}));

export default useBlogStore;
