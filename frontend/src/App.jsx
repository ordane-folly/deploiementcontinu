import { useEffect, useState } from "react";
import {
  getPosts,
  createPost,
  deletePost,
  updatePost,
} from "./services/api";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadPosts();
  }, []);

  function loadPosts() {
    getPosts().then((data) => setPosts(data));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (editId) {
      updatePost(editId, { title, content }).then(() => {
        setEditId(null);
        setTitle("");
        setContent("");
        loadPosts();
      });
    } else {
      createPost({ title, content }).then(() => {
        setTitle("");
        setContent("");
        loadPosts();
      });
    }
  }

  function handleDelete(id) {
    deletePost(id).then(() => loadPosts());
  }

  function handleEdit(post) {
    setEditId(post.id);
    setTitle(post.title);
    setContent(post.content);
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Posts</h1>

      {/* FORMULAIRE */}
      <form onSubmit={handleSubmit} className="mb-6 space-y-3">
        <input
          className="w-full border p-2"
          placeholder="Titre"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          className="w-full border p-2"
          placeholder="Contenu"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <button className="bg-blue-600 text-white px-4 py-2">
          {editId ? "Modifier" : "Ajouter"}
        </button>
      </form>

      {/* LISTE */}
      {posts.map((post) => (
        <div key={post.id} className="border p-4 mb-3">
          <h2 className="font-bold">{post.title}</h2>
          <p>{post.content}</p>

          <div className="mt-2 space-x-2">
            <button
              onClick={() => handleEdit(post)}
              className="bg-yellow-500 text-white px-3 py-1"
            >
              Modifier
            </button>

            <button
              onClick={() => handleDelete(post.id)}
              className="bg-red-600 text-white px-3 py-1"
            >
              Supprimer
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
