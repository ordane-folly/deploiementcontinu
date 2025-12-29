const API_URL = "http://127.0.0.1:8000/api";

export async function getPosts() {
  const response = await fetch(`${API_URL}/posts`);
  return response.json();
}
export async function createPost(post) {
  const response = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });

  return response.json();
}
export async function deletePost(id) {
  return fetch(`${API_URL}/posts/${id}`, {
    method: "DELETE",
  });
}

export async function updatePost(id, post) {
  const response = await fetch(`${API_URL}/posts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });

  return response.json();
}


