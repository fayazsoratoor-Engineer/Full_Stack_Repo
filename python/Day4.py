a = 10
b = 20

print(a == b)
print(a != b)
print(a > b)
print(a < b)
print(a >= b)
print(a <= b)

age = 22

print(age > 18 and age < 30)
print(age > 18 or age < 10)
print(not age > 18)


age = 22
has_id = True

print(age >= 18 and has_id == True)

fruits = ["apple", "banana", "mango"]

print("apple" in fruits)
print("orange" not in fruits)

a = [10, 20]
b = a
c = [10, 20]

print(a is b)
print(a is c)
print(a == c)


a = 5
b = 3

print(a & b)
print(a | b)
print(a ^ b)