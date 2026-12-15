class ListNode {
	val: number;
	next: ListNode | null;
	constructor(val: number = 0, next: ListNode | null = null) {
		this.val = val;
		this.next = next;
	}
}



function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
	if (head === null) return null;

	let len: number = 0;
	
	let current: ListNode | null = head;
	while (current) {
		len++;
		current = current.next;
	}

	const target = len - n;
	if (target === 0) {
		return head.next
	}

	current = head;
	for (let i = 0; i < target - 1; i++) {
		current =current!.next;
	}

	current!.next =current!.next!.next

	return head;
}


// Create the linked list: 10 → 20 → 30 → 40 → 50
const node5 = new ListNode(50);
const node4 = new ListNode(40, node5);
const node3 = new ListNode(30, node4);
const node2 = new ListNode(20, node3);
const head = new ListNode(10, node2);

// Remove the 2nd node from the end
const result = removeNthFromEnd(head, 2);

// Print the resulting linked list
let current = result;

while (current !== null) {
	console.log(current.val);
	current = current.next;
}