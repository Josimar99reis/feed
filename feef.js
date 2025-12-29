let posts = [];

document.getElementById('post-btn').addEventListener('click', (e) => {
  e.preventDefault();
  const postText = document.getElementById('post-text').value;
  if (postText !== '') {
    fetch('https://api.thecatapi.com/v1/images/search')
      .then(response => response.json())
      .then(data => {
        const post = {
          data: new Date(),
          nomeUsuario: 'Você',
          avatar: 'https://via.placeholder.com/40',
          texto: postText,
          imagem: data[0].url,
          likes: 0
        };
        posts.unshift(post);
        atualizarListaPosts();
        document.getElementById('post-text').value = '';
      })
      .catch(error => console.error(error));
  }
});

function atualizarListaPosts() {
  const postList = document.getElementById('post-list');
  postList.innerHTML = '';
  posts.forEach((post, index) => {
    const postElement = document.createElement('div');
    postElement.className = 'post';
    postElement.innerHTML = `
      <img class="avatar" src="${post.avatar}">
      <span class="username">${post.nomeUsuario}</span>
      <p>${post.texto}</p>
      <img src="${post.imagem}">
      <button class="like-btn" data-index="${index}">Curtir (${post.likes})</button>
    `;
    postList.appendChild(postElement);
    document.querySelectorAll('.like-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const index = btn.dataset.index;
        posts[index].likes++;
        atualizarListaPosts();
      });
    });
  });
}