#!/usr/bin/env python

from __future__ import annotations
from typing import Optional

class ListNode:
	def __init__(self, head: Optional['ListNode'], val: int = 0) -> None:
		self.next: Optional['ListNode'] = head
		self.val = val

	@staticmethod
	def reorderList(head: Optional['ListNode']):
		if not head or not head.next:
			return head

		# Find the end of the first half
		slow: ListNode = head
		fast: ListNode = head
		while fast.next and fast.next.next:
			assert slow.next is not None
			slow = slow.next
			fast = fast.next.next

		# Split and reverse the second half
		curr: Optional[ListNode] = slow.next
		slow.next = None
		prev: Optional[ListNode] = None
		while curr:
			next_ = curr.next
			curr.next = prev
			prev, curr = curr, next_
		

		# Merge the two halves
		first: Optional[ListNode] = head
		second: Optional[ListNode] = prev
		while first and second:
			first.next, first = second, first.next
			second.next, second = first, second.next

		return head

# Create the linked list: 1 -> 2 -> 3 -> 4 -> 5

head = ListNode(None, 1)
head.next = ListNode(None, 2)
head.next.next = ListNode(None, 3)
head.next.next.next = ListNode(None, 4)
head.next.next.next.next = ListNode(None, 5)

# Reorder the linked list
ListNode.reorderList(head)

# Print the reordered linked list
current = head
while current:
	print(current.val, end=" -> ")
	current = current.next

print("None")