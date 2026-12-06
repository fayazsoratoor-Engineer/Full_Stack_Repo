num={1,2,3,4,7,8,5,3,21}
num.add(91)
num.update([12,23,435])
print(num)
num.remove(23)
print(num)
num.discard(25)
print(num)
num.pop()
print(num)
# num.clear()
print(num)
print(2 in num)

num1={2,3,4}
num2={3,4,5}
print(num1.union(num2))
print(num1.intersection(num2))
print(num1.difference(num2))
print(num1|num2)
print(num1&num2)
print(num2-num1)
# 9. Symmetric Difference
# This returns elements that are in either set, but not in both.

# Kannada: ಎರಡು Sets ಗಳಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ಇಲ್ಲದ elements ಗಳನ್ನು ನೀಡುತ್ತದೆ.

print(num1.symmetric_difference(num2))
print(num1^num2)
print(num1.intersection_update(num2))