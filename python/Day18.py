def fact(n):
    if n==0:
        return 1
    return n*fact(n-1)

print(fact(5))



def count(num):
    #2. What is a Base Case? Base case = Stopping condition.
    if num==1:
        return
    print(num)
    count(num-1)

count(5)

def outer():
    print("This is Outer Function")

    def inner():
        print("This is inner function")
    inner()

outer()


#nonlocal

def outer():
    x=10

    def inner():
        nonlocal x
        x=12
    print(x)
    inner()
    print(x)

outer()

#global
count=10
def chamge():
    
    global count
    count=20
    print(count)
chamge()

print(count)