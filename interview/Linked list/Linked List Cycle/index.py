#!/usr/bin/env python

from typing import Optional

class ListNode:
	def __init__(self, val: int = 0, next: Optional['ListNode'] = None):
		self.val = val
		self.next = next

	class Solution:
		def hasCycle(self, head: Optional['ListNode']) -> bool:
			visited_node = set()

			current_node = head
			while current_node is not None:
				if current_node in visited_node:
					return True

				visited_node.add(current_node)
				current_node = current_node.next

			return False

solution = ListNode.Solution()

node1 = ListNode(10)
node2 = ListNode(20)
node3 = ListNode(30)
node4 = ListNode(40)

node1.next = node2
node2.next = node3
node3.next = node4

# node4.next = null
node4.next = node2

print(solution.hasCycle(node1))