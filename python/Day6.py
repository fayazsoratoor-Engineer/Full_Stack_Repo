age = 22
has_id = True

if age >= 18 and has_id == True:
    print("You can enter")
else:
    print("You cannot enter")

day = "Sunday"

if day == "Sunday" or day == "Saturday":
    print("Holiday")
else:
    print("Working day")


is_raining = False

if not is_raining:
    print("Go outside")
else:
    print("Stay at home")


age = 20
marks = 85

if age >= 18:
    if marks >= 60:
        print("Admission approved")
    else:
        print("Marks are insufficient")
else:
    print("Age is insufficient")