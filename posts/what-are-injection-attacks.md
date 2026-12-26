---
title: WHAT ARE INJECTION ATTACKS?
date: 2026-12-26
cover: /images/Injection Attack Breaching Digital Shield.png
summary: Injection attacks explained in a non-technical way
tags:
  - Cyber Security
  - CTF
  - Hacking
  - Explanation
draft: false
---
## Basic Explanation

Injection attacks are attacks that happen when an attacker insert a malicious input to manipulate the source code of an application through a normal user input. There are many types of injection attacks but they all follow the same logic

## Non-technical explanaiton

Imagine the application as your own body or as you, and the user input as food. The food it's either bad or good. If you eat food that is good, nothing is going to happen and you'll continue your day as normal, but eating bad food (food that expired or something) might lead to some bad outcomes such food poising, and all kinds of stuff. Injection attacks work the same, good input = good results, bad input = bad results (basically GIGO (Garbage In/Garbage Out for my non-technical readers) but instead the garbage out is a gold mine for the attacker)

## So what is happens when you get bad input?

The attacker can manipulate the application to do what they want, for example, they can read the database, steal session cookies, access other users' accounts, etc. Basically they can force the application to do things that it wasn't intended to do. Your body wasn't intended to have a running stomach the whole day but because of the bad food, now you have to live your day on the toilet

## How do you prevent Injectio Attacks?

Simple, just like how you check the food's expiration date before you eat to verify wheter it's safe to eat or not, you can also use a technique called "input sanitisation". This clean the input from bad to somewhat good (hackers are creative, keep that in mind), it's like washing a fruit before you eat it to make sure it's safe for consumption. As input sanitisation can stop majority of the attcks but it shouldn't stop or inturrupt users' normal activities