add=lambda a,b:a+b
print(add(12,12))



sub=lambda a,b,c:a+b+-c
print(sub(2,3,1))



print(sub(2,3,4))



#map
num=[1,2,3,4,5,6]
result=list(map(lambda x:x**2,num))
print(result)


marks=[45,23,56,78,56,70,45]
passed=list(filter(lambda x:x>=35,marks))
print(passed)

names = ["fayaz", "rahul", "arun"]

result = list(map(lambda name: name.upper(), names))

print(result)

nums=[1,2,3,4,5,6]
sqr=list(map(lambda x: x**2,nums))
print(sqr)
numbers = [1, 2, 3, 4, 5, 6, 7]
odd=list(filter(lambda x:x%2!=0,numbers))
print(odd)


marks = [45, 70, 85, 30, 90]
marks60=list(filter(lambda x:x>60,marks))
print(marks60)

prices = [100, 200, 300]
add=list(map(lambda x:x+10,prices))
print(add)