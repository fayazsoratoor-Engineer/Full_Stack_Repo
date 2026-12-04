name = "Fayaz"

print(name.isalpha())
number = "12345"

print(number.isdigit())

value = "Fayaz123"

print(value.isalnum())

text = "python"

print(text.islower())

text = "PYTHON"

print(text.isupper())

text = "Python Programming"

print(text.startswith("Python"))

text = "Python Programming"

print(text.endswith("Programming"))

text = "I love Python"

result = text.split()

print(result)

fruits = "apple,banana,mango"

print(fruits.split(","))

words = ["I", "love", "Python"]

result = " ".join(words)

print(result)

text = "  Python  "
print(text.strip())


text = "  Python  "
print(text.lstrip())

text = "  Python  "
print(text.rstrip())


text = "I like Java"

new_text = text.replace("Java", "Python")

print(new_text)

text = "apple apple apple"

print(text.replace("apple", "mango",2))

college = "AGMRCET"
print(f"My college is {college}")

email = input("Enter your email: ")

if "@" in email and email.endswith(".com"):
    print("Basic email format accepted")
else:
    print("Invalid email format")