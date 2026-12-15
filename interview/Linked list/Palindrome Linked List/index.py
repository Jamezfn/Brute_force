#!/usr/bin/env python

from typing import Optional, List

class ListNode:
	def __init__(self, val: int = 0, next: Optional['ListNode'] = None):
		self.val = val
		self.next = next

	@staticmethod
	def isPalindrome(head: "ListNode"):
		vals: List[int] = []

		current = head
		while current:
			vals.append(current.val)
			current = current.next

		return vals == vals[::-1]

# Create nodes
node1 = ListNode(1)
node2 = ListNode(2)
node3 = ListNode(2)
node4 = ListNode(1)

# Connect nodes
node1.next = node2
node2.next = node3
node3.next = node4

# Call the static method
print(ListNode.isPalindrome(node1))