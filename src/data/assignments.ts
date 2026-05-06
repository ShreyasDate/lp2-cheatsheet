export interface Assignment {
  id: number;
  name: string;
  subject: "IS" | "AI";
  code: string;
}

const assignments: Assignment[] = [
  {
    id: 1,
    name: "AND / XOR",
    subject: "IS",
    code: `# Bitwise AND and XOR on string characters

s = input("Enter a string: ")
print("Original:", s)

and_result = ""
xor_result = ""

for c in s:
    ascii_val = ord(c)      # char to number
    and_result = and_result + chr(ascii_val & 127)
    xor_result = xor_result + chr(ascii_val ^ 127)

print("After AND with 127:", and_result)
print("After XOR with 127:", xor_result)

# XOR is reversible - doing it again gives original
xor_back = ""
for c in xor_result:
    xor_back = xor_back + chr(ord(c) ^ 127)

print("XOR reversed:", xor_back)
print("Same as original?", xor_back == s)`,
  },
  {
    id: 2,
    name: "Transposition Cipher",
    subject: "IS",
    code: `# Transposition Cipher - rearranges characters using a key

import math

def encrypt(message, key):
    # create empty columns
    cipher = []
    for i in range(key):
        cipher.append("")

    # fill columns by jumping 'key' steps
    for col in range(key):
        pointer = col
        while pointer < len(message):
            cipher[col] = cipher[col] + message[pointer]
            pointer = pointer + key

    # join all columns
    result = ""
    for col in cipher:
        result = result + col
    return result

def decrypt(ciphertext, key):
    num_cols = key
    num_rows = math.ceil(len(ciphertext) / key)
    num_shaded = (num_cols * num_rows) - len(ciphertext)

    # create empty rows
    plain = []
    for i in range(num_rows):
        plain.append("")

    col = 0
    row = 0

    # fill rows from ciphertext column by column
    for symbol in ciphertext:
        plain[row] = plain[row] + symbol
        row = row + 1
        if (row == num_rows) or (row == num_rows - 1 and col >= num_cols - num_shaded):
            row = 0
            col = col + 1

    result = ""
    for r in plain:
        result = result + r
    return result

message = input("Enter message: ")
key = int(input("Enter key: "))

encrypted = encrypt(message, key)
print("Encrypted:", encrypted)

decrypted = decrypt(encrypted, key)
print("Decrypted:", decrypted)`,
  },
  {
    id: 3,
    name: "DES",
    subject: "IS",
    code: `# DES - symmetric block cipher, key = 8 bytes, block = 8 bytes
# install: pip install pycryptodome

from Crypto.Cipher import DES
from Crypto.Util.Padding import pad, unpad

key = b'8bytekey'                        # must be exactly 8 bytes
cipher = DES.new(key, DES.MODE_ECB)

text = b'HelloDES'

encrypted = cipher.encrypt(pad(text, 8)) # pad to multiple of 8
print("Encrypted:", encrypted)

decrypted = unpad(cipher.decrypt(encrypted), 8)
print("Decrypted:", decrypted)`,
  },
  {
    id: 4,
    name: "AES",
    subject: "IS",
    code: `# AES - stronger than DES, key = 16 bytes, block = 16 bytes
# install: pip install pycryptodome

from Crypto.Cipher import AES
from Crypto.Util.Padding import pad, unpad

key = b'0123456789abcdef'                  # must be exactly 16 bytes
cipher = AES.new(key, AES.MODE_ECB)

text = b'HelloAESWorld!!'

encrypted = cipher.encrypt(pad(text, 16))  # pad to multiple of 16
print("Encrypted:", encrypted)

decrypted = unpad(cipher.decrypt(encrypted), 16)
print("Decrypted:", decrypted)`,
  },
  {
    id: 5,
    name: "RSA",
    subject: "IS",
    code: `# RSA - asymmetric cipher, public key encrypts, private key decrypts
# install: pip install pycryptodome

from Crypto.PublicKey import RSA
from Crypto.Cipher import PKCS1_OAEP

key = RSA.generate(2048)       # generate key pair
public_key = key.publickey()   # extract public key

# encrypt with public key
cipher = PKCS1_OAEP.new(public_key)
message = b'HelloRSA'
encrypted = cipher.encrypt(message)
print("Encrypted:", encrypted)

# decrypt with private key
cipher = PKCS1_OAEP.new(key)
decrypted = cipher.decrypt(encrypted)
print("Decrypted:", decrypted)`,
  },
  {
    id: 6,
    name: "BFS",
    subject: "AI",
    code: `# BFS - explores graph level by level using a queue

from collections import deque

def bfs(graph, start):
    visited = set()
    queue = deque([start])   # queue starts with first node
    visited.add(start)

    while queue:
        vertex = queue.popleft()   # take first from queue (FIFO)
        print(vertex, end=" ")

        for neighbour in graph[vertex]:
            if neighbour not in visited:
                visited.add(neighbour)
                queue.append(neighbour)  # add to end of queue

graph = {
    'A': ['B', 'C', 'E'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F', 'G'],
    'D': ['B'],
    'E': ['A', 'B', 'D'],
    'F': ['C'],
    'G': ['C']
}

print("BFS Traversal:")
bfs(graph, 'A')
# Output: A B C E D F G`,
  },
  {
    id: 7,
    name: "DFS",
    subject: "AI",
    code: `# DFS - goes deep into one path first using recursion

def dfs(graph, start, visited=None):
    if visited is None:
        visited = set()

    visited.add(start)
    print(start, end=" ")

    for neighbour in graph[start]:
        if neighbour not in visited:
            dfs(graph, neighbour, visited)  # go deeper (recursive)

    return visited

graph = {
    'A': ['B', 'C', 'E'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F', 'G'],
    'D': ['B'],
    'E': ['A', 'B', 'D'],
    'F': ['C'],
    'G': ['C']
}

print("DFS Traversal:")
dfs(graph, 'A')
# Output: A B D E C F G`,
  },
  {
    id: 8,
    name: "Prim's Algorithm",
    subject: "AI",
    code: `# Prim's - finds Minimum Spanning Tree using greedy approach
# always picks cheapest edge to an unvisited node

INF = 9999999
N = 5

# adjacency matrix - G[i][j] = weight, 0 = no edge
G = [
    [0, 9, 75, 0, 0],
    [9, 0, 95, 19, 42],
    [75, 95, 0, 51, 66],
    [0, 19, 51, 0, 31],
    [0, 42, 66, 31, 0]
]

selected = [False] * N  # tracks which nodes are in MST
selected[0] = True      # start from node 0

print("Edge : Weight")

for _ in range(N - 1):  # need N-1 edges for N nodes
    minimum = INF
    x = 0
    y = 0

    # find cheapest edge from selected to unselected node
    for i in range(N):
        if selected[i]:
            for j in range(N):
                if not selected[j] and G[i][j]:
                    if minimum > G[i][j]:
                        minimum = G[i][j]
                        x = i
                        y = j

    print(f"{x} - {y} : {G[x][y]}")
    selected[y] = True`,
  },
  {
    id: 9,
    name: "N-Queens",
    subject: "AI",
    code: `# N-Queens - place N queens so none attack each other
# backtracking: try -> if fail -> undo -> try next

N = 4

def is_safe(board, row, col):
    # check same row to the left
    for i in range(col):
        if board[row][i] == 1:
            return False

    # check upper left diagonal
    i, j = row, col
    while i >= 0 and j >= 0:
        if board[i][j] == 1:
            return False
        i -= 1
        j -= 1

    # check lower left diagonal
    i, j = row, col
    while i < N and j >= 0:
        if board[i][j] == 1:
            return False
        i += 1
        j -= 1

    return True

def solve_nq_util(board, col):
    if col >= N:           # all columns filled = solution found
        return True

    for i in range(N):
        if is_safe(board, i, col):
            board[i][col] = 1              # place queen
            if solve_nq_util(board, col + 1):
                return True
            board[i][col] = 0              # backtrack

    return False

def solve_nq():
    board = []
    for i in range(N):
        row = []
        for j in range(N):
            row.append(0)
        board.append(row)

    if not solve_nq_util(board, 0):
        print("No solution exists")
        return

    for row in board:
        print(row)

solve_nq()`,
  },
  {
    id: 10,
    name: "Chatbot",
    subject: "AI",
    code: `# Rule-based chatbot - responds using if-else rules

from datetime import datetime

def chatbot():
    print("Hello! I am your chatbot.")
    name = input("Enter your name: ")
    print("Nice to meet you,", name)

    while True:
        print("\\nHow can I help you?")
        print("1. Tell time")
        print("2. Tell date")
        print("3. Simple questions")
        print("4. Exit")

        choice = input("Enter choice: ")

        if choice == "1":
            print("Current Time:", datetime.now().strftime("%H:%M:%S"))

        elif choice == "2":
            print("Today's Date:", datetime.now().strftime("%d-%m-%Y"))

        elif choice == "3":
            question = input("Ask me something: ").lower()
            if "hello" in question:
                print("Hello there!")
            elif "how are you" in question:
                print("I am fine!")
            elif "your name" in question:
                print("I am a simple chatbot.")
            else:
                print("Sorry, I don't understand that.")

        elif choice == "4":
            print("Goodbye!")
            break

        else:
            print("Invalid choice!")

chatbot()`,
  },
  {
    id: 11,
    name: "Student Info System",
    subject: "AI",
    code: `# Student Info System - CRUD using CSV file

import csv

student_fields = ['roll', 'name', 'age', 'email', 'phone']
student_database = 'students.csv'

def display_menu():
    print("------------------------------------------")
    print(" Welcome to Student Information System")
    print("------------------------------------------")
    print("1. Add New Student")
    print("2. View Students")
    print("3. Search Student")
    print("4. Update Student")
    print("5. Delete Student")
    print("6. Quit")

def add_student():
    student_data = []
    for field in student_fields:
        student_data.append(input("Enter " + field + ": "))
    with open(student_database, "a", encoding="utf-8") as f:
        csv.writer(f).writerows([student_data])
    print("Saved!")
    input("Press any key to continue")

def view_students():
    with open(student_database, "r", encoding="utf-8") as f:
        reader = csv.reader(f)
        for x in student_fields:
            print(x, end="\\t |")
        print("\\n" + "-"*60)
        for row in reader:
            for item in row:
                print(item, end="\\t |")
            print()
    input("Press any key to continue")

def search_student():
    roll = input("Enter roll no.: ")
    with open(student_database, "r", encoding="utf-8") as f:
        for row in csv.reader(f):
            if len(row) > 0 and roll == row[0]:
                print("Roll:", row[0], "| Name:", row[1], "| Age:", row[2])
                print("Email:", row[3], "| Phone:", row[4])
                break
        else:
            print("Not found")
    input("Press any key to continue")

def update_student():
    roll = input("Enter roll no. to update: ")
    updated_data = []
    found = False
    with open(student_database, "r", encoding="utf-8") as f:
        for row in csv.reader(f):
            if len(row) > 0 and roll == row[0]:
                found = True
                new_data = []
                for field in student_fields:
                    new_data.append(input("Enter " + field + ": "))
                updated_data.append(new_data)
            else:
                updated_data.append(row)
    if found:
        with open(student_database, "w", encoding="utf-8") as f:
            csv.writer(f).writerows(updated_data)
        print("Updated!")
    else:
        print("Not found")
    input("Press any key to continue")

def delete_student():
    roll = input("Enter roll no. to delete: ")
    updated_data = []
    found = False
    with open(student_database, "r", encoding="utf-8") as f:
        for row in csv.reader(f):
            if len(row) > 0 and roll == row[0]:
                found = True   # skip = delete
            else:
                updated_data.append(row)
    if found:
        with open(student_database, "w", encoding="utf-8") as f:
            csv.writer(f).writerows(updated_data)
        print("Deleted!")
    else:
        print("Not found")
    input("Press any key to continue")

while True:
    display_menu()
    choice = input("Enter your choice: ")
    if choice == '1':
        add_student()
    elif choice == '2':
        view_students()
    elif choice == '3':
        search_student()
    elif choice == '4':
        update_student()
    elif choice == '5':
        delete_student()
    else:
        break

print("Thank you!")`,
  },
];

export default assignments;
