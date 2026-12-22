from typing import List

def minHarvestRate(apples: List[int], h: int) -> int:

	def time_taken(rate):
		time: int = 0

		for i in range(len(apples)):
			time += (apples[i] + rate - 1) // rate

		return time

	l, r = 1, max(apples)
	while l < r:
		mid = (r + l) // 2
		if time_taken(mid) > h:
			l = mid + 1
		else:
			r = mid
	return r

print(minHarvestRate([4, 7, 9, 12], 6))