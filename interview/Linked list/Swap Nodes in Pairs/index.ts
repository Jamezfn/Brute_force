class ListNode {
	val: number;
	next: ListNode | null;

	constructor(next: ListNode | null = null, val: number = 0) {
		this.next = next;
		this.val = val;
	}

	static swapPairs(head: ListNode | null): ListNode | null {
		let dummy = new ListNode();
		dummy.next = head;

		let prev: ListNode = dummy;
		while (prev.next && prev.next.next) {
			const first = prev.next;
			const second = prev.next.next;

			first.next = second.next;
			second.next = first;
			prev.next = second;

			prev = first
		}

		return dummy.next;
	}
}


// Test: 1 -> 2 -> 3 -> 4 (built tail-first because next comes before val)
const list = new ListNode(new ListNode(new ListNode(new ListNode(null, 4), 3), 2), 1);

let cur: ListNode | null = ListNode.swapPairs(list);
const out: number[] = [];
while (cur) {
	out.push(cur.val);
	cur = cur.next;
}
console.log(out.join(" -> ") + " -> null"); // 2 -> 1 -> 4 -> 3 -> null