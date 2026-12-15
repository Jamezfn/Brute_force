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

		length: int = 0

		current = head
		while current:
			length += 1
			current = current.next

		target: int = length - n
		if target == 0:
			return head.next

		current = head
		for _ in range(target - 1):
			if current.next is not None:
				current = current.next

		if current.next is not None:
			current.next = current.next.next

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