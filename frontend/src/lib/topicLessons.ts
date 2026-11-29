export interface CheatCard {
  title: string;
  category: string;
  syntax: string;
  description: string;
  example: string;
  output: string;
}

export interface Pitfall {
  title: string;
  badCode: string;
  goodCode: string;
  explanation: string;
}

export interface RichTopicDetail {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  themeColor: string;
  estimatedMinutes: number;
  xpReward: number;
  starterLabCode: string;
  summary: string;
  markdownContent: string;
  cheatCards: CheatCard[];
  pitfalls: Pitfall[];
}

export const TOPIC_LESSONS: Record<string, RichTopicDetail> = {
  'topic-operators': {
    id: 'topic-operators',
    title: 'Python Operators Arena',
    subtitle: 'Master arithmetic, comparison, and logical operators to compute and control program logic.',
    icon: '⚡',
    themeColor: '#f59e0b',
    estimatedMinutes: 5,
    xpReward: 20,
    starterLabCode: `# ⚡ Interactive Operators Lab
# Try changing the numbers and operators below:

a = 15
b = 4

print("Addition (+):", a + b)
print("True Division (/):", a / b)
print("Floor Division (//):", a // b)
print("Modulus Remainder (%):", a % b)
print("Exponentiation (**):", a ** 2)

# Comparisons & Logic:
is_even = (a % 2 == 0)
print("Is 'a' even?", is_even)
print("Comparison (a > b and b > 0):", a > b and b > 0)
`,
    summary: 'Operators are special symbols in Python that perform mathematical, comparative, and logical calculations on variables and values.',
    markdownContent: `# Python Operators Arena ⚡

Operators are the building blocks of every Python program. They take one or more values (**operands**) and compute a new result.

---

### 1. Arithmetic Operators 🧮
Used to perform standard mathematical calculations:

| Operator | Name | Example | Result | Key Note |
|---|---|---|---|---|
| \`+\` | **Addition** | \`10 + 5\` | \`15\` | Also concatenates strings: \`"Py" + "thon"\` |
| \`-\` | **Subtraction** | \`10 - 4\` | \`6\` | Standard subtraction |
| \`*\` | **Multiplication** | \`6 * 7\` | \`42\` | Also repeats strings: \`"Go!" * 3\` |
| \`/\` | **True Division** | \`7 / 2\` | \`3.5\` | **Always** returns a \`float\` (decimal) |
| \`//\` | **Floor Division** | \`7 // 2\` | \`3\` | Discards decimal, rounds DOWN to nearest integer |
| \`%\` | **Modulus (Remainder)** | \`7 % 2\` | \`1\` | Remainder after division (great for odd/even checks!) |
| \`**\` | **Exponentiation** | \`2 ** 3\` | \`8\` | 2 raised to the power of 3 (\`2 * 2 * 2\`) |

> 💡 **Pro Tip**: The modulus operator \`%\` is the programmer's secret weapon! \`num % 2 == 0\` is the classic way to test if a number is even.

---

### 2. Comparison Operators 🔍
Comparison operators compare two values and **always** return a Boolean: \`True\` or \`False\`.

| Operator | Meaning | Example | Evaluates To |
|---|---|---|---|
| \`==\` | Equal to | \`5 == 5\` | \`True\` |
| \`!=\` | Not equal to | \`5 != 3\` | \`True\` |
| \`>\` | Greater than | \`10 > 20\` | \`False\` |
| \`<\` | Less than | \`3 < 8\` | \`True\` |
| \`>=\` | Greater than or equal | \`10 >= 10\` | \`True\` |
| \`<=\` | Less than or equal | \`4 <= 2\` | \`False\` |

> ⚠️ **Watch Out!** Do not confuse \`=\` (assignment) with \`==\` (equality check).
> - \`x = 5\` stores 5 into \`x\`.
> - \`x == 5\` asks *"Is x equal to 5?"*

---

### 3. Logical Operators 🧠
Used to combine conditional statements:

- **\`and\`**: Returns \`True\` only if **both** sides are \`True\`.
  \`\`\`python
  age = 18
  has_license = True
  can_drive = (age >= 18) and has_license  # True
  \`\`\`
- **\`or\`**: Returns \`True\` if **at least one** side is \`True\`.
  \`\`\`python
  is_weekend = True
  is_holiday = False
  can_sleep_in = is_weekend or is_holiday  # True
  \`\`\`
- **\`not\`**: Inverts the boolean value (\`not True\` becomes \`False\`).
  \`\`\`python
  game_over = False
  keep_playing = not game_over  # True
  \`\`\`

---

### 4. Operator Precedence (Order of Operations) 📐
Python follows mathematical **PEMDAS / BODMAS** rules:
1. **P**arentheses: \`()\`
2. **E**xponentiation: \`**\`
3. **M**ultiplication & **D**ivision: \`*\`, \`/\`, \`//\`, \`%\`
4. **A**ddition & **S**ubtraction: \`+\`, \`-\`
5. **C**omparison Operators: \`==\`, \`!=\`, \`<\`, \`>\`
6. **L**ogical Operators: \`not\`, then \`and\`, then \`or\`

\`\`\`python
# Without parentheses:
result1 = 2 + 3 * 4     # 14 (Multiplication happens first!)

# With parentheses:
result2 = (2 + 3) * 4   # 20 (Parentheses evaluate first!)
\`\`\`
`,
    cheatCards: [
      {
        title: 'Floor Division (//)',
        category: 'Arithmetic',
        syntax: 'a // b',
        description: 'Divides and rounds down to nearest whole number, dropping any decimal.',
        example: 'print(9 // 2)',
        output: '4'
      },
      {
        title: 'Modulus Remainder (%)',
        category: 'Arithmetic',
        syntax: 'a % b',
        description: 'Returns remainder of division. Use x % 2 == 0 to detect even numbers.',
        example: 'print(10 % 3)',
        output: '1'
      },
      {
        title: 'Power Operator (**)',
        category: 'Arithmetic',
        syntax: 'base ** exponent',
        description: 'Calculates exponentiation. In Python we use ** instead of ^.',
        example: 'print(3 ** 3)',
        output: '27'
      },
      {
        title: 'Equality vs Assignment',
        category: 'Comparison',
        syntax: 'a == b  vs  a = b',
        description: '== asks if two values are identical. = assigns a value into a variable.',
        example: 'print(5 == 5)',
        output: 'True'
      },
      {
        title: 'Logical AND / OR',
        category: 'Logic',
        syntax: 'cond1 and cond2 | cond1 or cond2',
        description: 'and requires both conditions True; or requires only one condition True.',
        example: 'print(True and False, True or False)',
        output: 'False True'
      },
      {
        title: 'String Multiplier',
        category: 'Trick',
        syntax: '"text" * n',
        description: 'Multiplying a string by an integer repeats it that many times.',
        example: 'print("🐍" * 3)',
        output: '🐍🐍🐍'
      }
    ],
    pitfalls: [
      {
        title: 'Single Equal Sign in Conditionals',
        badCode: 'if score = 100:  # SyntaxError!\n    print("Max score!")',
        goodCode: 'if score == 100:\n    print("Max score!")',
        explanation: 'A single "=" assigns a value. For comparison, always use double equal "==".'
      },
      {
        title: 'Assuming / returns an integer',
        badCode: 'result = 8 / 2\nprint(type(result))  # <class "float">, value is 4.0',
        goodCode: 'result = 8 // 2\nprint(type(result))  # <class "int">, value is 4',
        explanation: 'In Python 3, single slash / always produces a float (e.g. 4.0), even for clean division.'
      },
      {
        title: 'Using ^ for Exponentiation',
        badCode: 'power = 2 ^ 3  # In Python, ^ is Bitwise XOR, resulting in 1!',
        goodCode: 'power = 2 ** 3  # Evaluates to 8',
        explanation: 'Unlike math calculators, Python uses "**" for powers. "^" is bitwise XOR.'
      }
    ]
  },

  'topic-intro-python': {
    id: 'topic-intro-python',
    title: 'Python Foundations & Syntax',
    subtitle: 'Learn the print() function, comments, indentation, and writing your very first code.',
    icon: '🌱',
    themeColor: '#10b981',
    estimatedMinutes: 4,
    xpReward: 20,
    starterLabCode: `# 🌱 Welcome to Python!
# Run this code to see how print() and calculations work:

print("Hello, Python Explorer! 🚀")
print("Python was created by Guido van Rossum in 1991.")

# Doing calculations inside print:
print("25 * 4 =", 25 * 4)
print("Welcome " + "to " + "Code2Learn!")
print("✨" * 10)
`,
    summary: 'Python is a modern, human-friendly programming language designed for clarity and power. Every journey starts with print().',
    markdownContent: `# Welcome to Python Foundations 🌱

Python is one of the world's most popular and beloved programming languages. It powers **artificial intelligence, web applications, space exploration, and automated systems**.

---

### 1. The \`print()\` Function 📢
The \`print()\` function is your way of communicating with the world. It displays text, numbers, and calculations to the terminal:

\`\`\`python
print("Hello, World!")
print(42)
print("Level:", 1, "Health:", 100)
\`\`\`

> 💡 **Multiple Arguments**: You can pass multiple items separated by commas into \`print()\`. Python automatically puts a space between them!

---

### 2. Comments in Python 📝
Comments are notes written for humans that the Python interpreter ignores. Use the hash symbol \`#\`:

\`\`\`python
# This is a single line comment
score = 100  # You can also add comments at the end of a line
\`\`\`

---

### 3. Strings & Quotes 🔤
Text in Python is called a **string** and must be wrapped in quotes:
- Single quotes: \`'Hello'\`
- Double quotes: \`"Hello"\`
- Multi-line strings: \`"""Long paragraph..."""\`
`,
    cheatCards: [
      {
        title: 'Basic print()',
        category: 'I/O',
        syntax: 'print("Hello")',
        description: 'Outputs text or variables to the standard console.',
        example: 'print("Adventure begins!")',
        output: 'Adventure begins!'
      },
      {
        title: 'Multiple Print Arguments',
        category: 'I/O',
        syntax: 'print(a, b, c)',
        description: 'Comma separated items are printed with spaces in between.',
        example: 'print("Gold:", 50)',
        output: 'Gold: 50'
      },
      {
        title: 'Comments',
        category: 'Syntax',
        syntax: '# comment',
        description: 'Lines starting with # are ignored by Python.',
        example: '# Setup player\nhp = 100',
        output: '(no output)'
      }
    ],
    pitfalls: [
      {
        title: 'Unclosed Quotes',
        badCode: 'print("Hello World)  # SyntaxError: unterminated string',
        goodCode: 'print("Hello World")',
        explanation: 'Every opening quote must have a matching closing quote of the same type.'
      },
      {
        title: 'Missing Parentheses in print',
        badCode: 'print "Hello"  # Python 2 syntax, fails in Python 3',
        goodCode: 'print("Hello")',
        explanation: 'In Python 3, print is a function and requires parentheses.'
      }
    ]
  },

  'topic-variables-types': {
    id: 'topic-variables-types',
    title: 'Variables & Data Vault',
    subtitle: 'Store, update, and cast strings, integers, floats, and booleans in memory.',
    icon: '📦',
    themeColor: '#6366f1',
    estimatedMinutes: 5,
    xpReward: 20,
    starterLabCode: `# 📦 Variables & Types Lab
player_name = "Nova"
player_level = 5
health_percentage = 98.5
has_shield = True

print("Player:", player_name, "| Level:", player_level)
print("Type of player_name:", type(player_name))
print("Type of health_percentage:", type(health_percentage))

# Updating variables:
player_level = player_level + 1
print("Leveled up! New Level:", player_level)
`,
    summary: 'Variables are labeled containers in computer memory that hold data. Python automatically figures out data types dynamically.',
    markdownContent: `# Variables & Data Types 📦

In Python, a **variable** is like a labeled storage box in memory. You assign data into it using the assignment operator \`=\`.

---

### 1. The Four Fundamental Data Types 🧱

| Type | Name | Description | Example |
|---|---|---|---|
| \`str\` | **String** | Text enclosed in quotes | \`"Arthur"\`, \`'Excalibur'\` |
| \`int\` | **Integer** | Whole numbers (positive or negative) | \`42\`, \`-15\`, \`0\` |
| \`float\` | **Floating-point** | Real numbers with decimal fractions | \`3.14159\`, \`0.5\`, \`-9.8\` |
| \`bool\` | **Boolean** | Truth values: only two exist! | \`True\`, \`False\` |

---

### 2. Type Conversion (Casting) 🔄
You can convert values between types using constructor functions:

\`\`\`python
# String to Integer:
num = int("45")       # 45

# Integer to Float:
speed = float(10)     # 10.0

# Number to String:
message = "Level " + str(5)  # "Level 5"
\`\`\`

---

### 3. F-Strings (Formatted Strings) ✨
The modern, elegant way to embed variables inside text:

\`\`\`python
name = "Kael"
score = 250
print(f"Hero {name} has reached {score} points!")
\`\`\`
`,
    cheatCards: [
      {
        title: 'Variable Assignment',
        category: 'Basics',
        syntax: 'var_name = value',
        description: 'Creates or updates a variable in memory.',
        example: 'hero = "Link"\nprint(hero)',
        output: 'Link'
      },
      {
        title: 'Type Checking',
        category: 'Inspection',
        syntax: 'type(variable)',
        description: 'Returns the data type of the given variable.',
        example: 'print(type(42))',
        output: "<class 'int'>"
      },
      {
        title: 'f-Strings',
        category: 'Formatting',
        syntax: 'f"Text {var}"',
        description: 'Embeds expressions directly inside strings.',
        example: 'hp = 80\nprint(f"HP: {hp}%")',
        output: 'HP: 80%'
      }
    ],
    pitfalls: [
      {
        title: 'Concatenating string with integer',
        badCode: 'age = 20\nprint("Age: " + age)  # TypeError: can only concatenate str to str',
        goodCode: 'age = 20\nprint(f"Age: {age}")  # Or: print("Age:", age)',
        explanation: 'Python will not automatically turn numbers into strings with "+". Use f-strings instead!'
      }
    ]
  },

  'topic-conditions': {
    id: 'topic-conditions',
    title: 'Decision Dungeon (If / Elif / Else)',
    subtitle: 'Branch your program path dynamically based on Boolean logic and decisions.',
    icon: '🏰',
    themeColor: '#ec4899',
    estimatedMinutes: 5,
    xpReward: 20,
    starterLabCode: `# 🏰 Decision Making Lab
score = 85

if score >= 90:
    print("Grade: A - Master Alchemist! 🏆")
elif score >= 75:
    print("Grade: B - Skilled Apprentice! ⚔️")
elif score >= 50:
    print("Grade: C - Keep Training! 🛡️")
else:
    print("Grade: F - Try again! 💀")
`,
    summary: 'Branching logic gives your programs intelligence, allowing different code blocks to run based on runtime conditions.',
    markdownContent: `# Decision Making in Python 🏰

Real-world code must make choices. In Python, we use \`if\`, \`elif\`, and \`else\` statements to branch program flow.

---

### 1. The Anatomy of an If Statement 📐
\`\`\`python
if condition:
    # Indented block runs ONLY if condition is True
    print("Condition met!")
\`\`\`

> 🔑 **Indentation Matters**: Python uses 4 spaces (or 1 tab) of indentation to group blocks of code. Consistent indentation is strictly required!

---

### 2. Multi-Branch Logic (\`if\`, \`elif\`, \`else\`) 🔀
- **\`if\`**: Checked first.
- **\`elif\`** (short for else-if): Checked in order if previous conditions were False.
- **\`else\`**: The fallback branch when none of the conditions were met.
`,
    cheatCards: [
      {
        title: 'If Statement',
        category: 'Control Flow',
        syntax: 'if condition:',
        description: 'Executes indented block if condition evaluates to True.',
        example: 'if 5 > 2:\n    print("Yes")',
        output: 'Yes'
      },
      {
        title: 'Elif & Else',
        category: 'Control Flow',
        syntax: 'if ...: elif ...: else:',
        description: 'Handles multiple alternative branches and fallback.',
        example: 'x = 10\nif x > 5: print("Big")\nelse: print("Small")',
        output: 'Big'
      }
    ],
    pitfalls: [
      {
        title: 'Indentation Error',
        badCode: 'if True:\nprint("Indentation error!")',
        goodCode: 'if True:\n    print("Correctly indented!")',
        explanation: 'Code inside an if/elif/else block must be indented.'
      }
    ]
  },

  'topic-loops': {
    id: 'topic-loops',
    title: 'Loop Mountains (For & While)',
    subtitle: 'Automate repetitive tasks using for loops, range(), and while loops.',
    icon: '🏔️',
    themeColor: '#06b6d4',
    estimatedMinutes: 5,
    xpReward: 20,
    starterLabCode: `# 🏔️ Loop Mountains Lab

print("--- Counting with for loop ---")
for i in range(1, 6):
    print(f"Step {i}: Climbing higher... 🧗")

print("\\n--- While loop countdown ---")
countdown = 3
while countdown > 0:
    print(f"Liftoff in {countdown}...")
    countdown -= 1
print("🚀 Blastoff!")
`,
    summary: 'Loops allow you to repeat instructions thousands of times without writing repetitive code.',
    markdownContent: `# Loop Mountains: Iteration in Python 🏔️

Computers excel at repeating repetitive tasks with flawless accuracy. In Python, there are two main types of loops: **\`for\` loops** and **\`while\` loops**.

---

### 1. The \`for\` Loop & \`range()\` 🔁
Used when you know how many times you want to iterate:

\`\`\`python
# range(stop): 0 to stop-1
for i in range(5):
    print(i)  # Prints 0, 1, 2, 3, 4

# range(start, stop, step):
for count in range(2, 11, 2):
    print(count)  # Prints 2, 4, 6, 8, 10
\`\`\`

---

### 2. The \`while\` Loop ⏳
Repeats as long as a condition remains \`True\`:

\`\`\`python
energy = 3
while energy > 0:
    print("Mining crystal...")
    energy -= 1  # Decrement energy
\`\`\`
`,
    cheatCards: [
      {
        title: 'range() function',
        category: 'Loops',
        syntax: 'range(start, stop, step)',
        description: 'Generates a sequence of integers up to stop (exclusive).',
        example: 'print(list(range(1, 5)))',
        output: '[1, 2, 3, 4]'
      },
      {
        title: 'break & continue',
        category: 'Control',
        syntax: 'break | continue',
        description: 'break exits the loop immediately; continue skips to the next iteration.',
        example: 'for i in [1, 2, 3]:\n    if i == 2: break\n    print(i)',
        output: '1'
      }
    ],
    pitfalls: [
      {
        title: 'Infinite While Loop',
        badCode: 'count = 1\nwhile count > 0:\n    print(count) # Never stops because count never changes!',
        goodCode: 'count = 3\nwhile count > 0:\n    print(count)\n    count -= 1',
        explanation: 'Always ensure your while loop has a condition that will eventually become False.'
      }
    ]
  },

  'topic-collections': {
    id: 'topic-collections',
    title: 'Collection City (Lists & Dicts)',
    subtitle: 'Group, index, slice, and organize structured data in lists and key-value dictionaries.',
    icon: '🏙️',
    themeColor: '#8b5cf6',
    estimatedMinutes: 6,
    xpReward: 20,
    starterLabCode: `# 🏙️ Collection City Lab
# Python Lists:
inventory = ["potion", "shield", "bow"]
print("Initial Inventory:", inventory)
print("First item [0]:", inventory[0])
print("Last item [-1]:", inventory[-1])

# Adding items:
inventory.append("magic ring")
print("After append:", inventory)

# Python Dictionaries:
player = {
    "name": "Aria",
    "class": "Mage",
    "mana": 100
}
print(f"Player {player['name']} has {player['mana']} mana points.")
`,
    summary: 'Collections organize items into groups. Lists are ordered sequences; dictionaries store fast key-value lookups.',
    markdownContent: `# Collection City: Lists & Dictionaries 🏙️

Single variables hold one piece of data. **Collections** hold entire inventories, leaderboards, and datasets.

---

### 1. Python Lists \`[]\` 📋
Ordered, mutable (changeable) sequences:

\`\`\`python
items = ["sword", "shield", "potion"]

# 0-Based Indexing:
print(items[0])   # 'sword'
print(items[-1])  # 'potion' (Negative index counts from end!)

# Adding & Removing:
items.append("helmet")
items.remove("shield")
\`\`\`

---

### 2. Python Dictionaries \`{}\` 📖
Key-value mappings for labeled records:

\`\`\`python
spell = {
    "name": "Fireball",
    "damage": 85,
    "cost": 25
}
print(spell["name"])  # "Fireball"
\`\`\`
`,
    cheatCards: [
      {
        title: 'List Indexing',
        category: 'Lists',
        syntax: 'list[0] | list[-1]',
        description: 'First item is index 0. Last item is index -1.',
        example: 'vals = [10, 20, 30]\nprint(vals[0], vals[-1])',
        output: '10 30'
      },
      {
        title: 'List Slicing',
        category: 'Lists',
        syntax: 'list[start:stop]',
        description: 'Extracts a sublist from start up to stop (exclusive).',
        example: 'nums = [1, 2, 3, 4]\nprint(nums[1:3])',
        output: '[2, 3]'
      }
    ],
    pitfalls: [
      {
        title: 'IndexError: list index out of range',
        badCode: 'items = ["a", "b"]\nprint(items[2])  # Error! Valid indices are 0 and 1.',
        goodCode: 'items = ["a", "b"]\nprint(items[1])  # Prints "b"',
        explanation: 'Remember lists are 0-indexed. An item with length 2 only has indices 0 and 1.'
      }
    ]
  },

  'topic-functions': {
    id: 'topic-functions',
    title: 'Function Factory (Modular Code)',
    subtitle: 'Write reusable code blocks using def, parameters, arguments, and return values.',
    icon: '⚙️',
    themeColor: '#f97316',
    estimatedMinutes: 5,
    xpReward: 20,
    starterLabCode: `# ⚙️ Function Factory Lab

# Defining a function with parameters and return value:
def calculate_damage(base_attack, multiplier):
    total = base_attack * multiplier
    return total

# Calling the function:
hit1 = calculate_damage(50, 1.5)
hit2 = calculate_damage(100, 2.0)

print(f"Critical Hit 1: {hit1} damage!")
print(f"Critical Hit 2: {hit2} damage!")
`,
    summary: 'Functions are reusable machines in code. They take inputs (arguments), process them, and output a result (return value).',
    markdownContent: `# Function Factory: Modular Code ⚙️

Don't repeat yourself! **Functions** allow you to bundle logic into reusable recipes.

---

### 1. Defining & Calling Functions 🛠️
Use the \`def\` keyword:

\`\`\`python
def greet(player_name):
    return f"Welcome back, {player_name}!"

# Call the function:
message = greet("Rowan")
print(message)
\`\`\`

---

### 2. \`return\` vs \`print()\` ⚠️
- **\`print()\`** merely displays text on screen. It does not hand back a value to the rest of the program!
- **\`return\`** passes the computed result back to the caller, allowing you to store it in a variable.
`,
    cheatCards: [
      {
        title: 'Function Definition',
        category: 'Functions',
        syntax: 'def func_name(param): return val',
        description: 'Declares a reusable function with parameters and return.',
        example: 'def add(a, b): return a + b\nprint(add(3, 4))',
        output: '7'
      }
    ],
    pitfalls: [
      {
        title: 'Forgetting return in functions',
        badCode: 'def square(n):\n    ans = n * n  # No return statement!\nprint(square(4))  # Prints None',
        goodCode: 'def square(n):\n    return n * n\nprint(square(4))  # Prints 16',
        explanation: 'Without a return statement, a Python function automatically returns None.'
      }
    ]
  }
};
