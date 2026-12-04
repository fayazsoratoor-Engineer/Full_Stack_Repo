array=[1,2,3,4,5,6,7,8,9]
print(array[0:5])
print(array[2:7])
print(array.append(10))
print(array.pop())
print(array.insert(2, 99))
print(array.count(3))
print(array.index(4))
print(array.sort())
print(array.reverse())
print(array.copy())
print(array.clear())
print(array)
print(array.extend([11,12,13]))
print(array.remove(2))
print(1 in array)
for i in array:
    print(i)

marks = [85, 90, 75, 80, 95]

print("Student Marks:", marks)

total = sum(marks)

print("Total Marks:", total)

print("Number of Subjects:", len(marks))

average = total / len(marks)

print("Average:", average)