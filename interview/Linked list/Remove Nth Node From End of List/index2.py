#!/usr/bin/env python

from __future__ import annotations
from typing import Optional

class ListNode:
	def __init__(self, val: int = 0, next: Optional['ListNode'] = None):
		self.val = val
		self.next = next

	@staticmethod
	def removeNthFromEnd(head: ListNode | None, n: int):
		if head == None:
			return None
		
		slow, fast = head, head

		for _ in range(n):
			if fast.next is not None:
				fast = fast.next

		if not fast:
			return head.next

		while fast.next:
			fast = fast.next
			if slow.next is not None:
				slow = slow.next

		if slow.next is not None:
			slow.next = slow.next.next

		return head

# Create the linked list: 1 -> 2 -> 3 -> 4 -> 5

head = ListNode(1)
head.next = ListNode(2)
head.next.next = ListNode(3)
head.next.next.next = ListNode(4)
head.next.next.next.next = ListNode(5)

# Remove the 2nd node from the end
head = ListNode.removeNthFromEnd(head, 2)

# Print the resulting linked list
current = head

while current:
	print(current.val, end=" -> ")
	current = current.next

print("None")


# Linked list: 1 -> 2

head = ListNode(1)
head.next = ListNode(2)

# Remove the 2nd node from the end
head = ListNode.removeNthFromEnd(head, 2)

current = head

while current:
	print(current.val, end=" -> ")
	current = current.next

print("None")