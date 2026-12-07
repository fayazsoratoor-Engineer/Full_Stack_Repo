student = {
    "name": "Fayaz",
    "age": 21,
    "department": "CSE",
    "college": "AGMRCET"
}

print(student)
print(student.get("age"))
student["village"]="yaragupppi"
print(student)
student["age"]=22
print(student)
print(student.pop("village"))
print(student.popitem())
print(student)