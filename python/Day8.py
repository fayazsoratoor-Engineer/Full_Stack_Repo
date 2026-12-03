for i in range(10):
    if i % 2 == 0:
        print(f"{i} is even")
        if i == 4:
            break
        else:
            print(f"{i} is not 4")

for i in range(10):
    if i==5:
        continue
    print(i)
    if i == 8:
        pass

