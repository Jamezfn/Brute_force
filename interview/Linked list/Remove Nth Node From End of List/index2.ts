class ListNode {
	val: number;
	next: ListNode | null;
	constructor(val: number = 0, next: ListNode | null = null) {
		this.val = val;
		this.next = next;
	}
}


function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
	let fast: ListNode | null = head, slow: ListNode | null = head;

	for (let i = 0; i < n; i++){
		fast = fast!.next;
	}

	if (!fast) {
		return head!.next;
	}

	while (fast.next){
		fast = fast!.next;
		slow = slow!.next;
	}

	slow!.next = slow!.next!.next;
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