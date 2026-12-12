def greet(name="fayaz"):
    return "Hello "+name

print(greet())
# 7. Types of Function Arguments
# A. Positional Arguments
# B. Keyword Arguments
# C. Default Arguments
# D. Variable Length Arguments (*args)

def resume(name,age):
    print("name",name)
    print("age",age)
resume(age=23,name="Fyaaz")


def sums(*num):
    return sum(num)

print(sums(10,20,30,40))


# Local and Global Variables
def display():
    name = "Fayaz"
    print(name)

display()
#global
name = "Fayaz"

def display():
    print(name)

display()