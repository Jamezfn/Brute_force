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

		left, right = 0, len(vals) - 1
		while left < right:
			if (vals[left] != vals[right]):
				return False
			left, right = left + 1, right - 1

		return True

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

a = ListNode(1)
b = ListNode(2)
c = ListNode(3)

a.next = b
b.next = c

print(ListNode.isPalindrome(a))  # False