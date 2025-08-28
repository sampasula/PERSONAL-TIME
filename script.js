const posts = [
  {
    title: "My First Story",
    date: "2025-08-28",
    image: "images/sample1.jpg",
    content: "This is my first story. I am sharing my thoughts here."
  },
  {
    title: "Thoughts About Life",
    date: "2025-08-27",
    image: "images/sample2.jpg",
    content: "Life is a journey, and we learn every day."
  },
  {
    title: "Learning Web Design",
    date: "2025-08-26",
    image: "images/sample3.jpg",
    content: "I am building my personal website to share stories."
  }
];

function loadPosts(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  posts.forEach(post => {
    const postCard = document.createElement("div");
    postCard.className = "post-card";
    postCard.innerHTML = `
      <img src="${post.image}" alt="${post.title}">
      <h3>${post.title}</h3>
      <small>${post.date}</small>
      <p>${post.content}</p>
    `;
    container.appendChild(postCard);
  });
}

// Load posts on home and stories page
loadPosts("latestPosts");
loadPosts("allPosts");
