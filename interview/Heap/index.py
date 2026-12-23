import heapq
from typing import List
def kthLargest(nums: List[int], k: int) -> int:
	if not 1 <= k and k <= len(nums):
		raise ValueError("k must be between 1 and len(nums)")
	
	heap: List[int] = []
	for num in nums:
		if len(heap) < k:
			heapq.heappush(heap, num)
		elif num > heap[0]:
			heapq.heapreplace(heap, num)

	return heap[0]


print(kthLargest([5, 3, 2, 1, 4], 2))