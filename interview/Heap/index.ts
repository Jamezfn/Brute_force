function heapInsert(heap: number[], val: number) {
	heap.push(val);
	let i = heap.length - 1;
	while (i > 0) {
		const p = (i - 1) >> 1;
		if (heap[p] <= heap[i]) break;
		[heap[p], heap[i]] = [heap[i], heap[p]];
		i = p;
	}
}

function heapReplace(heap: number[], val: number) {
	if (heap.length && heap[0] < val) {
		heap[0] = val;
		let i = 0;
		while (2 * i + 1 < heap.length) {
			let j = 2 * i + 1;
			if (j + 1 < heap.length && heap[j + 1] < heap[j]) j++;
			if (heap[i] <= heap[j]) break;
			[heap[i], heap[j]] = [heap[j], heap[i]];
			i = j;
		}
	}
}

function kthLargest(nums: number[], k: number): number | null {
	if (!(1 <= k && k <= nums.length)) {
		return null;
	}

	const heap: number[] = [];
	for (const num of nums) {
		if (heap.length < k) {
			heapInsert(heap, num);
		}
		else if (num > heap[0]) {
			heapReplace(heap, num);
		}
	}
	return heap[0];
}

console.log(kthLargest([5, 3, 2, 1, 4], 2))