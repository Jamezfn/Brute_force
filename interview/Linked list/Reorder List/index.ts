class ListNode {
	val: number;
	next: ListNode | null;

	constructor(next: ListNode | null = null, val: number = 0) {
		this.next = next;
		this.val = val;
	}

	static reorderList(head: ListNode | null): void {
		if (!head || !head?.next) return;

		let slow = head;
		let fast = head;
		while (fast.next && fast.next.next) {
			slow = slow.next!
			fast = fast.next.next
		}

		let curr = slow.next;
		slow.next = null;
		let prev: ListNode | null = null;
		while (curr) {
			const next_ = curr.next;
			curr.next = prev;
			[prev, curr] = [curr, next_]
		}

		let first: ListNode | null = head;
		let second = prev;
		while (first && second) {
			[first.next, first] = [second, first.next];
			[second.next, second] = [first, second.next];
		}
	}
}

// Create the linked list: 1 -> 2 -> 3 -> 4 -> 5

const head = new ListNode(null, 1);
head.next = new ListNode(null, 2);
head.next.next = new ListNode(null, 3);
head.next.next.next = new ListNode(null, 4);
head.next.next.next.next = new ListNode(null, 5);

// Reorder the linked list
ListNode.reorderList(head);

// Print the reordered linked list
let current: ListNode | null = head;
const result: number[] = [];

while (current) {
	result.push(current.val);
	current = current.next;
}

console.log(result.join(" -> ") + " -> null");