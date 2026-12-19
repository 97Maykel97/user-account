export const appSettings = (() => {
	const devicesPerPage = 5;

	return {
		getDevicesPerPage() {
			return devicesPerPage;
		},
	};
})();
