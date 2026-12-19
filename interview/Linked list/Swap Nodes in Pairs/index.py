from __future__ import annotations
from typing import Optional

class ListNode:
	def __init__(self, next: Optional[ListNode] = None, val: int = 0) -> None:
		self.next = next
		self.val = val

	@staticmethod
	def swapPairs(head: Optional[ListNode]) -> Optional[ListNode]:
		if not head or not head.next:
			return head
		
		dummy = ListNode()
		dummy.next = head

		prev = dummy
		
		while prev.next and prev.next.next:
			first = prev.next
			second = prev.next.next

			first.next = second.next
			second.next = first
			prev.next = second

			prev = first

		return dummy.next


head = ListNode(ListNode(ListNode(ListNode(None, 4), 3), 2), 1)  # 1->2->3->4

cur = ListNode.swapPairs(head)
out = []
while cur:
	out.append(str(cur.val))
	cur = cur.next
print(" -> ".join(out) + " -> None")  # 2 -> 1 -> 4 -> 3 -> None