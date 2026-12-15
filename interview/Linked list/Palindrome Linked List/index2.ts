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

	let [left, right] = [0, vals.length - 1];
	while (left < right) {
		if (vals[left] !== vals[right]) {
			return false;
		}

		left++;
		right--;
	}

	return true;
}

const node1 = new ListNode(1);
const node2 = new ListNode(2);
const node3 = new ListNode(2);
const node4 = new ListNode(1);

// Connect the nodes
node1.next = node2;
node2.next = node3;
node3.next = node4;

// End of list
node4.next = null;

console.log(isPalindrome(node1)); // true