class ListNode {
	val: number;
	next: ListNode | null;

	constructor(val: number = 0, next: ListNode | null = null) {
		this.next = next;
		this.val = val;
	}
}


function isPalindrome(head: ListNode | null): boolean {
	const vals: number[] = [];
	
	let current = head;
	while (current) {
		vals.push(current.val);
		current = current.next;
	}

	return JSON.stringify(vals) === JSON.stringify(vals.reverse());
}