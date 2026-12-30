---
title: C Pointers
date: 2026-12-30
cover: /images/C Pointer.png
summary: My understanding with C pointers
tags:
  - C
  - Programming
draft: false
---
# C POINTERS

A pointer is a variable that stores the address of another variable.

## Why Pointers?

Pointers have many uses but I'm going to focus on variables and value manipulation. In C, values are allocated and stored in memory when declared and in doing so, you have to work with them a little differently. In some languages, a function can be set up to change your original variable directly, but C passes a copy of the value, so even after updating it in the function, the original value stays the same.

Take this for instance:

C++:

```cpp
#include <iostream>

void update(int &y) {
    y = 200;
}

int main() {
    int x = 5;
    update(x);
    std::cout << x;
}
```

This code will output `x` as 200, because `y` is a reference, which is another name for `x`.

C:

```c
#include <stdio.h>

void update(int y) {
    y = 200;
}

int main(void) {
    int x = 5;
    update(x);
    printf("%d", x);
}
```

But this will output `x` as 5, because the function only changed its copy.

In order to understand how C passes values look at this example.  
Let's use a normal array (not in any language)

```text
nums = {10, 20, 30, 40, 50}
```

We all know in order to access the values inside an array we need to index: `nums[0]` to get 10.
Now passing variables in C is like passing the value of the element instead of its position:
e.g.

```text
update(20)
```

Instead of:

```text
update(position 1 of nums)
```

No matter what you do with the passed parameter, the value won't change if you pass the value instead of the position.
Pointers are like passing the position: if you don't pass a pointer to a function, the original value won't change no matter what you do in that function. In C, you get a variable's address with `&` and reach the value there with `*`.