self.addEventListener("activate", () => {
	console.log("claiming");
	self.clients.claim();
});

self.addEventListener("message", async () => {
	const clientArray = await self.clients.matchAll();
	console.log(`client list: ${clientArray.length}`);
	for (const client of clientArray) {
		console.log(client.url);
	}
});
