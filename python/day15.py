student = {
    "name": "Fayaz",
    "age": 21,
    "department": "CSE",
    "college": "AGMRCET"
}
student2=student.copy()
print(student)
print(student.get("age"))
student["village"]="yaragupppi"
print(student)
student["age"]=22
print(student)
print(student.pop("village"))
print(student.popitem())
print(student)
del student["department"]
print(student)
student.clear()
print(type(student))

dicts={
    "name": "Fayaz",
        "age": 21,
        "department": "CSE",
        "college": "AGMRCET"
}
print(dicts.keys())
print(dicts.values())
print(dicts.items())
dicts.update({"city": "Hubballi", "age": 22})
print(dicts)

print("\n")
print(student2)


for i in student2.keys():
    print(i)


for j in student2.values():
    print(j)

for k,j  in student2.items():
    print(k,j)



students = {
    "student1": {
        "name": "Rahul",
        "age": 21
    },

    "student2": {
        "name": "Kiran",
        "age": 22
    }
}

print(students["student1"]["name"])

print(students["student2"]["name"])