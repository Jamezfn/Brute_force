function minRate(apples: number[], h: number): number {
	function time_take(rate: number): number {
		let time: number = 0;

		for (let i = 0; i < apples.length; i++) {
			time += Math.ceil(apples[i] / rate);
		}

		return time;
	}

	let [l, r] = [1, Math.max(...apples)];
	while (l < r) {
		let mid = Math.floor((l + r) / 2);
		if (time_take(mid) > h) {
			l = mid + 1;
		}
		else {
			r = mid;
		}
	}

	return l
}

console.log((minRate([4, 7, 9, 12], 6)));