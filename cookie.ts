export const setCookie = (name: string, value: string, days?: number, domain?: string) => {
	let expires = '';
	if (days) {
		const date = new Date();
		date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
		expires = `; expires=${date.toUTCString()}`;
	}
	let cookie = `${name}=${value}${expires}; path=/`;
	if (domain) {
		cookie += `; domain=${domain}`;
	}
	document.cookie = cookie;
};

export const getCookie = (name: string): string | null => {
	const nameEQ = `${name}=`;
	const ca = document.cookie.split(';');
	for (let i = 0; i < ca.length; i++) {
		let c = ca[i];
		if (!c) continue;
		while (c.charAt(0) === ' ') c = c.substring(1, c.length);
		if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
	}
	return null;
};

export const removeCookie = (name: string) => {
	setCookie(name, '', -1);
};
