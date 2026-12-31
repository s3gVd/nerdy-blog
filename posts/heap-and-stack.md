---
title: Heap and Stack
date: 2026-12-31
cover: /images/Stack vs Heap Memory Showdown.png
summary: My understanding of heap and stack
tags:
  - Programming
  - Memory
  - C
draft: false
---
# Difference between the Stack and the Heap

The stack and the heap are both regions of memory. They differ in how space is allocated and freed.

## Stack

The stack is exactly what it sounds like: each new item goes on top of the previous one, and items are removed in **LIFO (Last In, First Out)** order.

### Analogy

Imagine putting slices of bread on a plate one by one. The first slice is at the bottom and the last is on top. When you want to eat, you start at the top and work your way down.

### Why the stack?

It holds a frame for each function call, including things like local variables and parameters. When the function returns, its frame is freed automatically. This is very fast, but space is limited.

## Heap

The heap has no LIFO order. Data goes wherever there's suitable free space. You free it manually, or a garbage collector or the language's ownership rules do it for you.

### Analogy

A shelf, where you can put and remove items in any order.

### Why the heap?

It's usually much larger, and data there can outlive the function that created it. It's slower because the program has to find and keep track of free space.

Think of the stack as your desk and the heap as a storeroom. The desk is quick to reach but small and cleared often, while the storeroom holds more, takes longer to get to and keeps things until someone clears them out.

## The difference

| Stack | Heap |
|---|---|
| LIFO order | No fixed order |
| Faster | Slower |
| Smaller | Larger |
| Freed automatically on function return | Freed manually, by garbage collector or by ownership rules |
| Function frames and local variables | Dynamically allocated data |