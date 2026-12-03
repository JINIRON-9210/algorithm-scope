import random

randomRange = 10
lst = [k for k in range(randomRange)]
random.shuffle(lst)

print(lst)

for i in range(len(lst)):
    for j in range(len(lst)-i-1):
        if lst[j] > lst[j+1]:
            lst[j], lst[j+1] = lst[j+1], lst[j]

print(lst)