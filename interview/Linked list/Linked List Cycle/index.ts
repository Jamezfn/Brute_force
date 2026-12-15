class ListNode {
	val: number;
	next: ListNode | null;

	constructor(val: number = 0, next: ListNode | null = null) {
		this.val = val;
		this.next = next;
	}
}

function hasCycle(head: ListNode | null) {
	const visitedNodes = new Set<ListNode>();

	let currentNode = head;

	while (currentNode !== null) {
		if (visitedNodes.has(currentNode)) {
			return true;
		}

		visitedNodes.add(currentNode);
		currentNode = currentNode.next
	}

	return false;
}

const node1 = new ListNode(10);
const node2 = new ListNode(20);
const node3 = new ListNode(30);
const node4 = new ListNode(40);

node1.next = node2;
node2.next = node3;
node3.next = node4;

// node4.next = null;
node4.next = node2;

console.log(hasCycle(node1));