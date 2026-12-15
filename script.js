const container = document.querySelector('.container');
const login = document.querySelector('.signinlink');
const registerLink = document.querySelector('.signuplink');

registerLink.addEventListener('click', () => {
  container.classList.add('active');
});

login.addEventListener('click', () => {
  container.classList.remove('active');
});
