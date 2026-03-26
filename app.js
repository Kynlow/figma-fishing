const $form = document.querySelector("#auth-view-page");
const $googleBtn = document.querySelector("#googleconnexion");

$form.addEventListener("submit", (e) => {
	e.preventDefault();
});

$googleBtn.addEventListener("click", () => {
	window.location = "/google.html";
});
