async function run() {
	const swRegistration = await navigator.serviceWorker.register("sw.js");

	const sw = swRegistration.active;

	const listClients = document.querySelector("#list-clients");
	listClients.addEventListener("click", () => {
		sw.postMessage("log clients");
	});
}

run();
