<!-- TOC START -->
**Table of Contents** — 10 subtopics · 318 questions

- [Output Tracing (76)](#output-tracing-76)
- [Arrays & Functions (46)](#arrays--functions-46)
  - [Arrays & Functions (45)](#arrays--functions-45)
  - [Off-topic / Misplaced Questions (1)](#off-topic--misplaced-questions-1)
- [Programming Concepts (41)](#programming-concepts-41)
  - [Programming & OOP Concepts (36)](#programming--oop-concepts-36)
  - [Off-topic / Misplaced Questions (4)](#off-topic--misplaced-questions-4)
- [Data Types & Variables (40)](#data-types--variables-40)
- [Control Statements & Loops (38)](#control-statements--loops-38)
- [Operators & Expressions (31)](#operators--expressions-31)
- [Pointers & Memory Allocation (29)](#pointers--memory-allocation-29)
- [Storage Classes & Scope (9)](#storage-classes--scope-9)
- [Recursion (7)](#recursion-7)
- [Flowcharts & Algorithms (1)](#flowcharts--algorithms-1)

<!-- TOC END -->

---

## Output Tracing (76)

1. **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
   ```cpp
   int fun(int *p) {
   *p = *p + 10;
   return *p;
   }
   int main() {
   int x = 5;
   cout << fun(&x);
   return 0;
   }
   ```
   (a) 15  
   (b) 10  
   (c) 25  
   (d) 5

   answer: a — 15  
   explanation: fun receives the address of x, so *p = *p + 10 changes x to 15 and returns 15.

2. **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
   ```cpp
   int main() {
   int x=3, y=2;
   if (x==3)
   y=2;
   else
   y=3;
   cout<<x<<" "<<y<<endl;
   return 0;
   }
   ```
   (a) 3 3  
   (b) 3 2  
   (c) 2 3  
   (d) 3 1

   answer: b — 3 2  
   explanation: x is 3 so the if branch runs and keeps y = 2; the program prints "3 2".

3. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
   ```c
   int main() {
   int x=20, y=10, z=5;
   printf("%d", x>y>z);
   return 0;
   }
   ```
   (a) 20  
   (b) 10  
   (c) 0  
   (d) 1

   answer: c — 0  
   explanation: > is left-associative, so x>y>z becomes (20>10)>5 = 1>5 = 0.

4. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
   ```c
   int main() {
   double k=0;
   for(k=0.0;k<3.0; k++)
   printf("muli");
   return 0;
   }
   ```
   (a) run time error  
   (b) muli is printed infinitely  
   (c) muli is printed twice  
   (d) muli is printed thrice

   answer: d — muli is printed thrice  
   explanation: k takes the values 0.0, 1.0 and 2.0 before 3.0 fails the test, so the loop body runs three times.

5. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
   ```c
   int main() {
   int i,j, count;
   count=0;for (i=0; i<5; i++) {
   for(j=0;j<i;j++) {
   count++;
   }
   }
   printf("%d", count);
   return 0;
   }
   ```
   (a) 1  
   (b) 5  
   (c) 10  
   (d) 25

   answer: c — 10  
   explanation: The inner loop runs i times for each i, giving 0+1+2+3+4 = 10.

6. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
   ```c
   int main() {
   int x = 107;
   char y = 'Q';
   printf("%c%d",x, y);
   return 0;
   }
   ```
   (a) 107, Q  
   (b) k, 81  
   (c) k, Q  
   (d) Q, K

   answer: b — k, 81  
   explanation: %c prints int 107 as the character 'k', and %d prints char 'Q' as its ASCII code 81.

7. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
   ```c
   int main() {
   int data [2][3][2]={0,1,2,3,4,5,6,7,8,9,10,11};
   int i=0,j=2, k = 1;
   printf("%d\n", data [i][j][k]);
   return 0;
   }
   ```
   (a) 0  
   (b) 5  
   (c) 6  
   (d) 11

   answer: b — 5  
   explanation: The flat index is i*3*2 + j*2 + k = 0 + 4 + 1 = 5, and the initialiser puts 5 at that position.

8. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
   ```c
   int main() {
   int i= 11, j = 3;
   printf("%d\n", i|j);
   return 0;
   }
   ```
   (a) 11  
   (b) 12  
   (c) 13  
   (d) 14

   answer: a — 11  
   explanation: 11 is 1011 and 3 is 0011, so bitwise OR gives 1011 = 11.

9. **What will be the output of this C program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)]*
   ```c
   #include<stdio.h>
   int main() {
   float p=10.5;
   int a=5*p+5.0;
   printf("%d\n",a);
   return 0;
   }
   ```
   a) 57.500000  
   b) 57  
   c) 57.000000  
   d) The program has errors and will not run.

   answer: b — 57  
   explanation: 5*10.5 + 5.0 = 57.5, and assigning to int truncates the fraction to 57.

10. **Which of the following Output of this program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
   ```c
   #include <stdio.h>
   int main() {
   static int i=5;
   if (--i) {
   printf("%d ",i);
   main() ;
   }
   }
   ```
   (A) 4 3 2 1  
   (B) 1 2 3 4  
   (C) 4 4 4 4  
   (D) 0 0 0 0

   answer: A — 4 3 2 1  
   explanation: i is static so it keeps its value across the recursive main() calls, printing 4, 3, 2, 1 before --i makes it 0 and the if fails.

11. **Given Output:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
   ```c
   #include <stdio.h>
   int main() {
   int y = 0;
   int x = (y != 0);
   printf("%d", x);
   return 0;
   }
   ```
   (A) 0  
   (B) 1  
   (C) A bog negative Number  
   (D) Compiler Error

   answer: A — 0  
   explanation: y is 0, so the comparison y != 0 is false and x gets the value 0.

12. **How many times will loop iterate?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

13. **What will be the output of the following “C” code fragment?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
   ```c
   x=0;
   while (x<100)
   x+=2;
   print(x);
   ```
   a) 99  
   b) 100  
   c) 101  
   d) 98

   answer: b — 100  
   explanation: x increases by 2 from 0 and the loop stops as soon as x reaches 100, which fails x<100.

14. **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
   ```c
   void main() {
   int i=i++, j=j++, k=k++;
   printf("%d %d %d", i, j, k);
   }
   ```
   (a) 1 1 1  
   (b) 0 0 0  
   (c) garbage values  
   (d) Error

   answer: c — garbage values  
   explanation: i, j and k are used in their own initialisers before they hold any value, so the variables are uninitialised and print garbage.

15. **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
   ```c
   void main() {
   struct xx {
   int x=3;
   char name[] = "hello";
   };
   struct xx *s = malloc(sizeof(struct xx));
   printf("%d", s->x);
   printf("%s", s->name);
   }
   ```
   (a) 3 hello  
   (b) Compiler Error  
   (c) Linking error  
   (d) None of these

   answer: b — Compiler Error  
   explanation: C does not allow a member to be initialised inside a struct declaration, so int x=3 and char name[]="hello" are rejected.

16. **Assume that the size of an integer is 4 bytes, predict the output of following program.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*
   ```c
   #include <stdio.h>
   int main() {
   int i = 12;
   int j = sizeof(i++);
   printf("%d %d", i, j);
   return 0;
   }
   ```
   (a) 12 4  
   (b) 13 4  
   (c) Compiler Error  
   (d) 0 4

   answer: a — 12 4  
   explanation: sizeof is a compile-time operator and does not evaluate its operand, so i++ never runs; i stays 12 and j is 4.

17. **Which is the correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
   ```c
   int i = 4; printf("%d %d", +1,i++); printf("%d", i++);
   ```
   a) 4 5 6  
   b) 5 7 8  
   c) 6 4 6  
   d) 1 4 5

   answer: d — 1 4 5  
   explanation: +1 is unary plus giving 1, and i++ yields 4 while making i 5; the second printf then yields 5.

18. **Which is correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*
   ```c
   int a = 100; int *p = &a +2; *p = 22; printf("%d", a);
   ```
   a) 100  
   b) 22  
   c) Error  
   d) Garbage value

   answer: a — 100  
   explanation: &a + 2 points past the variable, so writing 22 there does not touch a, which still prints 100 (this is undefined behaviour).

19. **Find the correct output:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
   ```c
   int a = 10,b = 20; a ^= b; b ^= a; a ^= b;
   printf("%d %d", a, b);
   ```
   a) 20 30  
   b) 10 30  
   c) 20 10  
   d) Garbage Value

   answer: c — 20 10  
   explanation: The three XOR steps are the classic swap without a temporary, so a becomes 20 and b becomes 10.

20. **What is the correct output of the following C program statements?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*
   ```c
   int array[]={6, 7, 8, 9, 0, 1, 2, 4, 5, 6}, *p=array+5;
   printf("%d\n",p[1]);
   ```
   a. 1  
   b. 2  
   c. 3  
   d. Compile Error

   answer: b — 2  
   explanation: p points at array[5], so p[1] is array[6], which is 2.

21. **What is the output for the following C code segment?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*
   ```c
   int i;
   if(printf("0")) i = 5;
   else i = 3;
   printf("%d",i);
   ```
   a. 3  
   b. 5  
   c. 03  
   d. 05

   answer: d — 05  
   explanation: printf("0") prints 0 and returns 1 (characters written), which is true, so i becomes 5 and is printed after the 0.

22. **Consider the function fun (x, y) below. That is the value of fun (4, 3)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
   ```c
   int fun(int x, int y) {
   if (x == 0)
   return y;
   return fun(x - 1, x + y);
   }
   ```
   a. 13  
   b. 12  
   c. 9  
   d. 10

   answer: a — 13  
   explanation: The calls run fun(4,3) → fun(3,7) → fun(2,10) → fun(1,12) → fun(0,13), and the last one returns y = 13.

23. **What does the following function do?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
   ```c
   int fun(int x, int y) {
   if (y == 0) return 0;
   return (x + fun(x, y-1));
   }
   ```
   a. x+y  
   b. x+x*y  
   c. x*y  
   d. xy

   answer: c — x*y  
   explanation: The function adds x to itself y times before hitting the base case, which is repeated addition, i.e. x*y.

24. **Find Output:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*
   ```c
   #include<stdio.h>
   struct Testnode { char x, y, z; };
   int main() {
   struct Testnode node1 = {'1', '0', 'c'+3};
   struct Testnode *node2 = &node1;
   printf("%c, %c", *((char*)node2+1),*((char*)node2+2));
   return 0;
   }
   ```
   Which one is the output of the above program?  
   a. 0, f  
   b. 0, c+3  
   c. '0', 'c+3'  
   d. '0', 'f'

   answer: a — 0, f  
   explanation: The bytes are read through a char pointer, and the third member 'c'+3 is 99+3 = 102, which %c prints as f without quotes.

25. **Find the output:** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 163 (ET: N/A)]*
   ```c
   int a= 10, c, b;
   c = (a=99)? b = 11:20;
   printf("%d, %d", a, c);
   ```
   a) 11, 99  
   b) 99, 11  
   c) 20, 11  
   d) 99, 20

   answer: b — 99, 11  
   explanation: (a=99) is an assignment whose value 99 is non-zero, so the true branch runs and c gets b = 11, while a is now 99.

26. **What will be the output of following code?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*
   ```c
   int x=5, y=5, z=5;
   printf("%d", ++z+y-1-y+z+x++);
   ```
   a) 15  
   b) 17  
   c) 16  
   d) 19

   answer: c — 16  
   explanation: ++z makes z 6, then 6+5-1-5+6 = 11, and x++ adds its old value 5, giving 16.

27. **What will be the output of the given line?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
   ```c
   printf("%d",sizeof(int));
   ```
   a) 2  
   b) 4  
   c) 1  
   d) 8

   answer: b — 4  
   explanation: On a normal 32-bit or 64-bit compiler an int is 4 bytes.

28. **Which for loop statement is invalid?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*  
   a) for(int x=10; k<=5; x/9)  
   b) for(int x=10; x>=2; --x)  
   c) for(int x=10; x>=200; x=3*x)  
   d) for(int x=10; x>=0; x+=2)

   answer: a — for(int x=10; k<=5; x/9)  
   explanation: k is never declared, so the condition does not compile; the other three are syntactically valid even though (d) loops forever.

29. **Which type of following errors is generated when the program is being execute?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*  
   A) Syntax error  
   B) Semantic error  
   C) Run-time error  
   D) Linker error

   answer: C — Run-time error  
   explanation: Run-time errors, such as divide by zero or an invalid memory access, appear only while the program is executing.

30. **Which is the correct output?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*
   ```c
   int i = 4;
   printf ("%d%d", ++i, i++);
   printf ("%d ", i++);
   ```
   a) 5 4 6  
   b) 5 7 8  
   c) 6 4 6  
   d) 4 5 7

   answer: c — 6 4 6  
   explanation: GCC evaluates printf arguments right to left, so i++ gives 4 (i becomes 5) and ++i then gives 6; the next printf yields 6.

31. **What will happen if this C program is compiled and executed?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)]*
   ```c
   #include<stdio.h>
   int main() {
   return 0;
   }
   ```
   a) The program will show some garbage output  
   b) There will be a compile error and the program will not execute  
   c) No output (Output screen will be empty)  
   d) There will be a run-time error

   answer: c — No output (Output screen will be empty)  
   explanation: main only returns 0 — there is no printf — so the program compiles, runs and prints nothing.

32. **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
   ```c
   #include<stdio.h>
   int main() {
   float p=10.5;
   int a=5*p+5.0;
   printf("%d\n",a);
   return 0;
   }
   ```
   a) 57.500000  
   b) 57  
   c) 57.000000  
   d) The program has errors and will not run.

   answer: b — 57  
   explanation: 5*10.5 + 5.0 = 57.5, and storing it in an int drops the fractional part.

33. **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
   ```c
   #include<stdio.h>
   int main() {
   int i=1;
   do{
   printf("%d-",i++);
   }while(i<=0);
   return 0;
   }
   ```
   a) 1-2-  
   b) 1-  
   c) No output (Output screen will be empty  
   d) The program will cause an infinite loop and has to be stopped manually

   answer: b — 1-  
   explanation: A do-while always runs the body once, printing "1-" and making i 2; the test i<=0 then fails immediately.

34. **If any error occurs due to violation of programming rule is ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Syntax error  
   b) Run-time Errors  
   c) Linker Errors  
   d) Logical Errors

   answer: a — Syntax error  
   explanation: Breaking the grammar rules of the language, such as a missing semicolon, is a syntax error caught by the compiler.

35. **Find output in C- Program:** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
   ```c
   #include<stdio.h>
   int main() {
   printf("%c", 100);
   return 0;
   }
   ```
   A) 100  
   B) one hundred  
   C) d  
   D) 0

   answer: C — d  
   explanation: %c prints the character whose ASCII code is 100, which is 'd'.

36. **What will be output if you compile & and execute following C code?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
   ```c
   void main() {
   const int i=5;
   i++;
   printf("%d", i);
   }
   ```
   a. 5  
   b. 6  
   c. 0  
   d. Compiler Error

   answer: d — Compiler Error  
   explanation: i is declared const, so the assignment in i++ is rejected at compile time.

37. **The following program:** *[nipu bhai mcq 34]*  
   ```c
   main( )
   {
       printf("%u", main);
   }
   ```
   results in

   (a) Printing of a garbage number  
   (b) An execution error  
   (c) Printing of starting address of the function main  
   (d) An infinite loop

   answer: c — Printing of starting address of the function main

38. **What is the output for the following C code segment?** *[Com. Bank(SO IT)-2025 nipu bhai mcq 42], [Com. Bank(SO IT)-2025 nipu bhai mcq 73]*  
   ```c
   int i;
   if ( printf ("0") ) i = 5;
   else i = 3;
   printf("%d", i);
   ```

   (a) 3  
   (b) 5  
   (c) 03  
   (d) 05

   answer: d — 05

39. **The statement printf("%d", 10? 0? 5: 11: 12); prints** *[nipu bhai mcq 42]*  
   (a) 10  
   (b) 0  
   (c) 12  
   (d) 11

   answer: d — 11

40. **The statement printf("%d", (a++)); prints** *[nipu bhai mcq 42]*  
   (a) The current value of a  
   (b) The value of a + 1  
   (c) An error message  
   (d) Garbage

   answer: a — The current value of a

41. **The statement printf("%d", ++5); prints** *[nipu bhai mcq 42]*  
   (a) 5  
   (b) 6  
   (c) An error message  
   (d) Garbage

   answer: c — An error message

42. **The statement printf("%d", size of ("")); prints** *[nipu bhai mcq 43]*  
   (a) An error message  
   (b) 0  
   (c) Garbage  
   (d) 1

   answer: d — 1

43. **printf("%c", 50);** *[nipu bhai mcq 44]*  
   (a) Prints 50  
   (b) Prints the ASCII equivalent of 50  
   (c) Prints garbage  
   (d) None of the above

   answer: b — Prints the ASCII equivalent of 50

44. **The following program fragment:** *[nipu bhai mcq 44]*  
   ```c
   int a = 4, b= 6;
   printf("%d", a==b);
   ```

   (a) Outputs an error message  
   (b) Prints 0  
   (c) Prints 1  
   (d) None of the above

   answer: b — Prints 0

45. **The following program fragment** *[nipu bhai mcq 45]*  
   ```c
   int a=4, b=6;
   printf("%d", a != b);
   ```

   (a) Outputs an error message  
   (b) Prints 0  
   (c) Prints 1  
   (d) None of the above

   answer: c — Prints 1

46. **What is the output of the following C code?** *[49th special BCS nipu bhai mcq 58]*  
   ```c
   int main() {
       int arr[5] = {1, 2, 3, 4, 5};
       int *p = (arr + 2);
       printf("%d", p[-1]);
       return 0;
   }
   ```

   (a) 2  
   (b) 3  
   (c) Undefined behaviour  
   (d) Compilation error

   answer: a — 2

47. **The following program:** *[nipu bhai mcq 59]*  
   ```c
   main( ){
       float a = 0.5, b = 0.7;
       if(b <= 0.7)
           if(a <0.5)
               printf("IES");
       else
           printf("PSU");
       else
           printf("IT");
   }
   ```
   outputs

   (a) PSU  
   (b) IES  
   (c) IT  
   (d) None of these

   answer: a — PSU

48. **Consider the following program:** *[nipu bhai mcq 60]*  
   ```c
   main ( )
   {
       char x[10], *ptr = x;
       scanf("%s", x);
       change (& x[4]); }
       change (char a[])}
       puts(a);
   }
   ```
   If abcdefg is the input, the output will be

   (a) abcd  
   (b) abc  
   (c) efg  
   (d) Garbage

   answer: c — efg

49. **What is the output of the following program segment?** *[nipu bhai mcq 61]*  
   ```c
   void max (int x, int y, int m)
   {
       if (x >5) m = x;
       else y = 1;
   }
   int main(){
       int i= 20, j= 5, k = 0;
       max(i, j, k); printf("%d", k);
   }
   ```

   (a) 5  
   (b) 20  
   (c) 0  
   (d) None of these

   answer: c — 0

50. **Consider the following program:** *[nipu bhai mcq 70]*  
   ```c
   main ()
   {putchar ('M');
       first ();
       putchar ('m'); }
   first ()
   {-------}
   second ()
   {putchar ('d'); }
   ```
   If M is the required output, then the body of first ( ) must be

   (a) Empty  
   (b) Second (); putchar ('a');  
   (c) Putchar ('a'); second (); printf ("%C", 'a');  
   (d) None of the above

   answer: c — Putchar ('a'); second (); printf ("%C", 'a');

51. **Find the output of the following code snippet:** *[49th Special BCS nipu bhai mcq 70]*  
   ```c
   #include <stdio.h>
   #define MULTIPLY(a,b) a/b
   int main() {
       int x = 5, y = 2, result;
       result = MULTIPLY(y+x, y+x);
       printf("%d", result);
       return 0;
   }
   ```

   (a) 1  
   (b) 7  
   (c) 9  
   (d) Runtime error

   answer: c — 9

52. **What will be the output of the following C code?** *[officer IT-2024 nipu bhai mcq 71]*  
   ```c
   int main() {
       int x=20, y=10, z=5;
       printf("%d", x>y>z);
       return 0;
   }
   ```

   (a) 20  
   (b) 10  
   (c) 0  
   (d) 1

   answer: c — 0

53. **What will be the output of the following C code?** *[officer IT-2024 nipu bhai mcq 71]*  
   ```c
   int main() {
       double k=0;
       for (k=0.0;k<3.0; k++)
       printf("muli");
       return 0;
   }
   ```

   (a) run time error  
   (b) muli is printed infinitely  
   (c) muli is printed twice  
   (d) muli is printed thrice

   answer: d — muli is printed thrice

54. **What will be the output of the following C code?** *[officer IT-2024 nipu bhai mcq 71]*  
   ```c
   int main() {
       int i,j, count;
       count=0;
       for (i=0; i<5; i++) {
           for(j=0; j<i; j++) {
               count++;
           }
       }
       printf("%d", count);
       return 0;
   }
   ```

   (a) 1  
   (b) 5  
   (c) 10  
   (d) 25

   answer: c — 10

55. **What does the following program print?** *[nipu bhai mcq 76]*  
   ```c
   #include <stdio.h>
   void f(int *p, int *q)
   {
       p = q
       *p = 2;
   }
   int i = 0, j = 1;
   int main( )
   {
       f(&i, &j); printf("%d %d\n", i, ));
   return 0;
   }
   ```

   (a) 2 2  
   (b) 2 1  
   (c) 0 1  
   (d) 0 2

56. **What is the value printed by the following C program?** *[nipu bhai mcq 77]*  
   ```c
   #include <stdio.h>
   int f(int *a, int n)
   {
       if (n <= 0) return 0;
       else if (*a % 2 == 0)
           return *a + f(a + 1, n - 1);
       else return *a - f(a + 1, n - 1);
   }
   int main( )
   {
       int a[ ] = {12, 7, 13, 4, 11, 6};
       printf("%d", f(a, 6));
       return 0;
   }
   ```

   (a) - 9  
   (b) 5  
   (c) 15  
   (d) 19

57. **What does the following fragment of C program print?** *[nipu bhai mcq 77]*  
   ```c
   char c[] = "GATE2026";
   char *p = c;
   printf("%d", p + p[3] - p[1]);
   ```

   (a) GATE 2026  
   (b) E2011  
   (c) 2011  
   (d) 011

58. **Consider the C function given below:** *[nipu bhai mcq 78]*  
   ```c
   int main()
       static int i = 50,
       int k
       if (i == 1) 1 {
           printf("something"):
           k = f(i):
           return 0:
       }
       else return 0;
   }
   ```
   Which one of the following is TRUE?

   (a) The function returns 0 for all values of j  
   (b) The function prints the string something for all values of j  
   (c) The function returns 0 when i = 50  
   (d) The function will exhaust the runtime stack or run into an infinite loop when j = 50

59. **Consider the following C program segment:** *[nipu bhai mcq 78]*  
   ```c
   #include <stdio.h>
   int main() {
       char s1[7]="1234", *p
       p = s1 + 2;
       'p = '0';
       printf("%s", 1);
   }
   ```
   What will be printed by the program?

   (a) 12  
   (b) 120400  
   (c) 1204  
   (d) 1034

60. **Consider the function:** *[nipu bhai mcq 81]*  
   ```c
   find (int x, int y)
   (return ((xy)?0: (x-y));)
   ```
   Let a, b be two non-negative integers. The call find (a, find (a, b)) can be used to find the

   (a) Maximum of a, b  
   (b) Positive difference of a, b  
   (c) Sum of a, b  
   (d) Minimum of a, b

61. **Let a, b be two non-negative integers. Which of the following calls, finds the positive difference of a and b?** *[nipu bhai mcq 81]*  
   (a) find (a, b) + find (b, a)  
   (b) find (a, find (a, b))  
   (c) a + find (a, b)  
   (d) b + find (a, b)

62. **The program fragment:** *[nipu bhai mcq 81]*  
   ```c
   int i = 263;
   putchar (i);
   ```

   (a) Prints 263  
   (b) Prints the ASCII equivalent of 263  
   (c) Rings the bell  
   (d) Prints garbage

63. **The following statement:** *[nipu bhai mcq 82]*  
   ```c
   printf("%f", 9/5);
   ```
   prints

   (a) 1.8  
   (b) 1.0  
   (c) 2.0  
   (d) None of these

64. **The statements:** *[nipu bhai mcq 82]*  
   ```c
   printf("%f", (float) 9/5);
   ```
   prints

   (a) 1.8  
   (b) 1.0  
   (c) 2.0  
   (d) None of these

65. **The following program fragment:** *[nipu bhai mcq 82]*  
   ```c
   int x = 4, y = x, i
   for (i = 1; i < 4; ++i)
   x += x;
   ```
   Outputs an integer that is same as

   (a) $8 \times y$  
   (b) $y \times (1 + 2 + 3 + 4)$  
   (c) $y \times 4$  
   (d) $y \times y$

66. **The following program fragment:** *[nipu bhai mcq 82]*  
   ```c
   if (a = 0)
   printf("a is zero");
   else
   printf("a is not zero");
   ```
   results in the printing of

   (a) a is zero  
   (b) a is not zero  
   (c) Nothing  
   (d) Garbage

67. **The following loop:** *[nipu bhai mcq 82]*  
   ```c
   for (i = 1,j= 10; i < 6; ++i, --j)
   printf("%d %d", i, j);
   ```
   prints

   (a) 1 10 2 9 3 8 4 7 5 6  
   (b) 1 2 3 4 5 10 9 8 7 9  
   (c) 1 1 1 1 1 9 9 9 9 9  
   (d) None of the above

68. **The following loop:** *[nipu bhai mcq 82]*  
   ```c
   for (putchar ('c'); putchar ('a'); putchar ('r'))
   putchar ('t');
   ```
   outputs

   (a) A syntax error  
   (b) Cartrt  
   (c) Catrat  
   (d) Catratratrat....

69. **The following program:** *[nipu bhai mcq 82]*  
   ```c
   main( )
   {
       int i = 5;
       if (i == 5)return;
       else printf "i is not five"); printf("over");
   }
   ```
   results in

   (a) A syntax error  
   (b) An execution error  
   (c) Printing of over  
   (d) Execution termination, without printing anything

70. **The following program fragment:** *[nipu bhai mcq 83]*  
   ```c
   int i = 5;
   do{
   putchar (i + 100);
   printf("%d", i--);}
   while (i);
   ```
   results in the printing of

   (a) i 5 h 4 g 3 f 2 e 1  
   (b) i 4 h 3 g 2 f 1 e 0  
   (c) An error message  
   (d) None of these

71. **The following program fragment:** *[nipu bhai mcq 83]*  
   ```c
   int i= 107, x = 5;
   printf((x >7)? "%d": "%c", i);
   ```
   results in

   (a) An execution error  
   (b) A syntax error  
   (c) Printing of k  
   (d) None of these

72. **Replacing > by < in the previous question results in** *[nipu bhai mcq 83]*  
   (a) Printing of 107  
   (b) A syntax error  
   (c) Printing of k  
   (d) None of these

73. **The following loop:** *[nipu bhai mcq 83]*  
   ```c
   while (printf("%d", printf("az")))
   printf("by");
   ```

   (a) Prints azbybyby...  
   (b) Prints axbyazbyazby....  
   (c) Results in a syntax error  
   (d) None of the above

74. **The following statements:** *[nipu bhai mcq 83]*  
   ```c
   for (i= 3; i = 5; i += 3)
   {
       printf("%d", i);
       ++ i;
   }
   ```
   will result in the printing of

   (a) 3 6 9 12  
   (b) 3 6 9 12 15  
   (c) 3 7 11  
   (d) 3 7 11 15

75. **What will be the output of the following C code?** *[nipu bhai mcq 87]*  
   ```c
   #include <stdio.h>
   int const print()
   {
       printf("CloudIT.com");
       return 0;
   }
   void main()
   {
       print();
   }
   ```

   (a) Error because function name cannot be preceded by const  
   (b) CloudIT.com  
   (c) CloudIT.com is printed infinite times  
   (d) Blank screen, no output

76. **What will be the output of the following C code considering the size of a short int is 2, char is 1 and int is 4 bytes?** *[nipu bhai mcq 87]*  
   ```c
   #include <stdio.h>
   int main()
   {
       short int i = 20;
       char c = 97;
       printf("%d, %d, %d\n", sizeof(i), sizeof((c), sizeof(c + i)));
       return 0;
   }
   ```

   (a) 2, 1, 2  
   (b) 2, 1, 1  
   (c) 2, 1, 4  
   (d) 2, 2, 8

## Arrays & Functions (46)

### Arrays & Functions (45)

1. **The number of values a function can return at a time?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL-ET(Software)-2023 nipu bhai mcq 73]*  
   a) 1  
   b) 2  
   c) 0  
   d) more than 2

   answer: a — 1  
   explanation: A C function returns a single value; multiple results need pointers, a struct or global variables.

2. **Which of the following correctly accesses the seventh element stored in arr, an array with 100 elements?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*  
   a) arr[6]  
   b) arr[7]  
   c) arr{6}  
   d) arr{7}

   answer: a — arr[6]  
   explanation: Array indexing starts at 0, so the seventh element sits at index 6; braces are not valid subscript syntax.

3. **Which of the following do not return any value?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) Constructor function  
   (খ) Friend function  
   (গ) In line Function  
   (ঘ) Member Functions

   answer: ক — Constructor function  
   explanation: A constructor has no return type at all — not even void — because its job is to initialise the object.

4. **Assuming an int is of 4 bytes, What is the size of “int array[15]”?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) 15  
   (খ) 19  
   (গ) 11  
   (ঘ) 60

   answer: ঘ — 60  
   explanation: 15 elements × 4 bytes each = 60 bytes.

5. **In C++, The library function exit() causes an exit from-** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 57 (ET: N/A)]*  
   (ক) a block of statements  
   (খ) a loop in which it occurs  
   (গ) a function in which it occurs  
   (ঘ) a program in which it occurs

   answer: ঘ — a program in which it occurs  
   explanation: exit() terminates the whole program immediately and returns the status code to the operating system.

6. **Which of the following is correct to initialize arrays in C?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 83 (ET: N/A)]*  
   a. int array = (1, 2, 3, 4, 5)  
   b. int array = {1, 2, 3, 4, 5}  
   c. int array() = (1, 2, 3, 4, 5)  
   d. int array[5] = {1, 2, 3, 4, 5}

   answer: d — int array[5] = {1, 2, 3, 4, 5}  
   explanation: An array needs square brackets for its size and braces for the initialiser list; parentheses are not valid.

7. **What is the access methodology in array?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 83 (ET: N/A)]*  
   a. Sequential  
   b. Random  
   c. Rational  
   d. Stochastic

   answer: b — Random  
   explanation: Element i is reached by computing base + i×size, so any element takes the same constant time — random access.

8. **An n*n array v is defined as follows: v[i, j]=i-j for all i, j; 1<=i<=n, 1<=j<=n, the sum of the element of array v is** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)], [Combined(O-IT/ICT)-2019 nipu bhai mcq 74]*  
   A) 0  
   B) n-1  
   C) n^2-3n+2  
   D) n^2(n+1)/2

   answer: A — 0  
   explanation: The terms pair up as (i-j) and (j-i), which cancel, and the diagonal terms are 0, so the whole sum is 0.

9. **When you pass array as an argument to a function, which actually gets passed?** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*  
   (a) Base address of the array  
   (b) The first element of the array  
   (c) Address of the first element of the array  
   (d) Address of the last element of the array

   answer: a — Base address of the array  
   explanation: An array name decays to a pointer to its first element, so only that address is passed, not a copy of the data (option c says the same thing).

10. **int number [] = {10,20,30,40,50}; number[3] =?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)], [SBL,JBL (SO-IT/ICT)-2018 nipu bhai mcq 74]*  
   A) 10  
   B) 20  
   C) 30  
   D) 40

   answer: D — 40  
   explanation: Indexing is zero-based, so number[3] is the fourth element, 40.

11. **Two dimensional arrays are also called?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*  
   A) table array  
   B) matrix array  
   C) both A and B  
   D) none of the above

   answer: C — both A and B  
   explanation: A 2-D array is arranged in rows and columns, so it is called both a table array and a matrix array.

12. **The smallest element of array index is called it-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) Lower Bound  
   B) Upper Bound  
   C) Range  
   D) Extraction

   answer: A — Lower Bound  
   explanation: The smallest valid index is the lower bound and the largest is the upper bound.

13. **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) Dynamic  
   B) const  
   C) a and b  
   D) none of the mentioned

   answer: B — const  
   explanation: Vector arithmetic passes operands by const reference, which avoids copying large objects while guaranteeing they are not modified.

14. **In C, if you pass an array as an argument to a function, what actually gets passed?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. Value of elements in array  
   b. First element of the array  
   c. Base address of the array  
   d. Address of the last element of the array

   answer: c — Base address of the array  
   explanation: The array name decays to a pointer to element 0, so the function receives that base address and works on the original array.

15. **Choose the false statements** *[nipu bhai mcq 52]*  
   (a) Array stores data of the same type  
   (b) Array can be a part of a structure  
   (c) Array of structure is allowed  
   (d) Structure stores data of the same type

   answer: d — Structure stores data of the same type

16. **Which one is correct to declare and initialize an array in C?** *[49th special BCS nipu bhai mcq 52], [49th special BCS nipu bhai mcq 73]*  
   (a) int arr(5) = {1,2,3,4,5};  
   (b) int arr[5] = {1,2,3,4,5};  
   (c) int arr() = 1,2,3,4,5;  
   (d) Array arr(5) = {1,2,3,4,5};

   answer: b — int arr[5] = {1,2,3,4,5};

17. **Pick the correct answers.** *[nipu bhai mcq 52]*  
   If x is an one dimensional array, then

   (a) &x[i] is same as x + i - 1  
   (b) \*(x + i) is same as \*(&x[i])  
   (c) (x + i) is same as x[i]  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)

18. **Let x be an array. Which of the following operations are illegal?** *[nipu bhai mcq 53]*  
   1. ++ x
   2. x + 1
   3. x++
   4. x \*2

   (a) 1 only  
   (b) 3 and 4  
   (c) 2, 3 and 4  
   (d) 1, 3 and 4

   answer: d — 1, 3 and 4

19. **If func is a function needing three arguments a1, a2, a3, then func can be invoked by** *[nipu bhai mcq 53]*  
   (a) func(a1, a2, a3);  
   (b) (\*func) (a1, a2, a3);  
   (c) \*func(a1, a2, a3);  
   (d) Both (a) and (b)

   answer: a — func(a1, a2, a3);

20. **The following program fragment:** *[nipu bhai mcq 53]*  
   ```c
   int x[5][5], i, j;
   for (i=0; i < 5 ; ++i)
   for (j=0; j < 5; j++)
   x[i][j] = x[j][i];
   ```

   (a) Transposes the given matrix x  
   (b) Makes the given matrix x, symmetric  
   (c) Doesn't alter the matrix x  
   (d) None of the above

   answer: b — Makes the given matrix x, symmetric

21. **Consider the array definition:** *[nipu bhai mcq 53]*  
   ```c
   int num [10] = {3, 3, 3};
   ```
   Pick the correct answers.

   (a) Num[9] is the last element of the array num  
   (b) The value of num [8] is 3  
   (c) The value of num [3] is 0  
   (d) None of the above

   answer: c — The value of num [3] is 0

22. **Consider the following type definition.** *[nipu bhai mcq 54]*  
   ```c
   typedef char x[10];
   x myArray [5];
   ```
   What will the size of (myArrray) be? (Assume one character occupies 1 byte)

   (a) 15 bytes  
   (b) 10 bytes  
   (c) 50 bytes  
   (d) 30 bytes

   answer: c — 50 bytes

23. **While passing an array as an actual argument, the function call must have the array name** *[nipu bhai mcq 54]*  
   (a) With empty brackets or void within the brackets  
   (b) With its size  
   (c) Alone  
   (d) None of the above

   answer: c — Alone

24. **Consider the statement:** *[nipu bhai mcq 54]*  
   ```c
   int val[2][4] = {1, 2, 3, 4, 5, 6, 7, 8};
   ```
   4 will be the value of when array declaration in the row-major order.

   (a) val [1] [4]  
   (b) val [0] [4]  
   (c) val [1] [1]  
   (d) None of these

   answer: d — None of these

25. **The maximum number of dimension an array can have in C is** *[nipu bhai mcq 54]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) None of these

   answer: d — None of these

26. **Under which of the following conditions, the size of an one-dimensional array needs to be specified?** *[nipu bhai mcq 54]*  
   (a) When initialization is a part of definition  
   (b) When it is a declaration  
   (c) When it is a formal parameter or actual parameter  
   (d) None of the above

   answer: d — None of the above

27. **If n has the value 3, then the statement** *[nipu bhai mcq 54]*  
   ```c
   a[++n] = n++;
   ```

   (a) Assigns 3 to a[5]  
   (b) Assigns 4 to a[5]  
   (c) Assigns 4 to a[4]  
   (d) What is assigned is complier-dependent

   answer: d — What is assigned is complier-dependent

28. **Lengths of the string "correct" and "correct string" are** *[nipu bhai mcq 55]*  
   (a) 7, 14  
   (b) 8, 14  
   (c) 6, 13  
   (d) Implementation dependant

   answer: a — 7, 14

29. **Consider the declaration:** *[nipu bhai mcq 60]*  
   ```c
   char x[ ] = "SUCCESS";
   char *y = "SUCCESS";
   ```
   Pick the correct answers.

   (a) The output of puts(x) and puts(y) will be the same.  
   (b) The output of puts(x) and puts(y) will be different.  
   (c) The output of and puts(y) is implementation dependent.  
   (d) None of the above comments are true.

   answer: a — The output of puts(x) and puts(y) will be the same.

30. **In which of the following case(s) is it possible to obtain different results for call-by-reference and call-by-name parameter passing?** *[nipu bhai mcq 61]*  
   (a) Passing an expression as a parameter  
   (b) Passing an array as a parameter  
   (c) Passing a pointer as a parameter  
   (d) Passing an array element as a parameter

   answer: d — Passing an array element as a parameter

31. **In which one of the following cases is it possible to obtain different results for call-by reference and call-by-name parameter passing methods?** *[nipu bhai mcq 62]*  
   (a) Passing a constant value as a parameter  
   (b) Passing the address of an array as a parameter  
   (c) Passing an array element as a parameter  
   (d) Passing an array

   answer: c — Passing an array element as a parameter

32. **Consider the following C function** *[nipu bhai mcq 62]*  
   ```c
   void swap (int a, int b)
   {
       int temp;
       temp = a;
       a = b;
       b = temp;
   }
   ```
   In order to exchange the values of two variables x and y

   (a) call swap (x, y)  
   (b) call swap (&x, &y)  
   (c) swap (x, y) cannot be used as it does not return any value  
   (d) swap (x, y) cannot be used as the parameters are passed by value

   answer: d — swap (x, y) cannot be used as the parameters are passed by value

33. **Use of functions:** *[nipu bhai mcq 63]*  
   1. Helps to avoid repeating a set of statement many times.
   2. Enhances the logical clarity of the program
   3. Helps to avoid repeated programming across programs.
   4. Makes the debugging task easier.

   (a) 1, 2 and 3  
   (b) 1, 3 and 4  
   (c) 1, 2 and 4  
   (d) 1, 2, 3 and 4

   answer: d — 1, 2, 3 and 4

34. **Pick the correct statements:** *[nipu bhai mcq 63]*  
   (a) The body of a function should have only on return statements.  
   (b) The body of function may have many return statements.  
   (c) A function can return only one value to the calling environment.  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)

35. **Max is a function that returns the larger of the two integers, given as arguments. Which of the following statements does not finds the large of three given numbers?** *[nipu bhai mcq 63]*  
   (a) max (max (a, b), max (a, c))  
   (b) max (a, max (a, c))  
   (c) max (max (a, b), max (b, c))  
   (d) max (b, max (a, c))

   answer: b — max (a, max (a, c))

36. **Forward declaration is absolutely necessary** *[nipu bhai mcq 63]*  
   (a) If a function returns a non-integer quantity.  
   (b) If the function call precedes its definition.  
   (c) If the function call precedes its definition and the function returns a non integer quantity.  
   (d) None of the above

   answer: c — If the function call precedes its definition and the function returns a non integer quantity.

37. **The results returned by function under value-result and reference parameter passing conventions** *[nipu bhai mcq 67]*  
   (a) Do not differ  
   (b) Differ in the presence of loops  
   (c) Differ in all cases  
   (d) May differ in the presence of exception

   answer: b — Differ in the presence of loops

38. **Consider the following declaration of a two-dimensional array in C** *[nipu bhai mcq 67]*  
   ```c
   char a[100][100];
   ```
   Assuming that the main memory is byte-addressable and that the array is stored starting from memory address 0, the address of a[40] [50] is

   (a) 4040  
   (b) 4050  
   (c) 5040  
   (d) 5050

   answer: b — 4050

39. **An array contains the following letters, Color = {E, L,E,C,T,I,O,N} The value of the variable, E = 3. Color [E] points to which value?** *[Combined(SO-IT/ICT)-2018 nipu bhai mcq 74]*  
   (a) E  
   (b) C  
   (c) T  
   (d) 1

   answer: b — C

40. **What is the length of character pointer in below code?** *[ICB(AP)2017 nipu bhai mcq 75]*  
   ```c
   char *str = "Hello"; printf("%d",strlen(str));
   ```

   (a) 3  
   (b) 5  
   (c) 2  
   (d) undefined

   answer: b — 5

41. **C does no automatic array bound checking. This is** *[nipu bhai mcq 78]*  
   (a) Not true always  
   (b) False  
   (c) C's asset  
   (d) C's shortcoming and always true

42. **If arr is a two dimensional array of 10 rows and 12 columns, then arr [5] logically points to the** *[nipu bhai mcq 80]*  
   (a) Sixth row  
   (b) Fifth row  
   (c) Fifth column  
   (d) Sixth columns

43. **A string that is a formal parameter can be declared** *[nipu bhai mcq 80]*  
   (a) An array with empty bracket  
   (b) A pointer to character  
   (c) None of the above  
   (d) Both (a) and (b) above

44. **Choose the correct statements:** *[nipu bhai mcq 80]*  
   (a) An entire array can be passed as argument to a function.  
   (b) A part of an array can be passed as argument to a function.  
   (c) Any change done to an array that is passed as an argument to a function will be local to the function.  
   (d) Both (a) and (b)

45. **What is the output of the above program?** *[nipu bhai mcq 99]*  
   ```c
   void main (/* Assume array begins at 1200 and int size = 2 byte */)
   {
   int arr [] = {2, 3, 4, 1, 6};
   printf ("% u % d", arr, sizeof (arr));
   }
   ```

   (a) 1200 10  
   (b) 1200 5  
   (c) 1210 10  
   (d) None of these

   answer: a — 1200 10

### Off-topic / Misplaced Questions (1)

1. **Which of the following is correct?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*  
   a. “X extends Y” is correct if and only if X is a class and Y is an interface  
   b. “X extends Y” is correct if and only if X is an interface and Y is a class  
   c. “X extends Y” is correct if X and Y are either both classes or both interfaces  
   d. “X extends Y” is correct for all combinations of X and Y being classes and/or interfaces

   answer: c — "X extends Y" is correct if X and Y are either both classes or both interfaces  
   explanation: A class extends a class and an interface extends an interface; a class uses implements, not extends, for an interface.

## Programming Concepts (41)

1. **Which symbol is used to end a statement in C/C++?** *[BPSC AP/AME 29-10-2026]*  
    ক) :  
    খ) ;  
    গ) .  
    ঘ) ,

    answer: খ — ;  
    explanation: C/C++ ভাষায় প্রতিটি স্টেটমেন্ট শেষ করতে সেমিকোলন (`;`) চিহ্ন ব্যবহৃত হয়।

### Programming & OOP Concepts (36)

1. **Which of the following is used to restrict access to certain details of an object in OOP? [ OOP-এ কোনটি object-এর কিছু বিস্তারিত তথ্য অ্যাক্সেস সীমিত করতে ব্যবহৃত হয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 218]]*  
   (a) Polymorphism  
   (b) Inheritance  
   (c) Abstraction  
   (d) Encapsulation

   answer: d — Encapsulation  
   explanation: Encapsulation bundles data with its methods and hides internal fields behind private access, so outside code cannot reach those details directly.

2. **In a doubly linked list, the number of pointers affected in insertion operation will be— [ ডাবলি লিঙ্কড লিস্টে ইনসারশন অপারেশনে কতটি পয়েন্টার প্রভাবিত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 347]]*  
   (A) 5  
   (B) 0  
   (C) 1  
   (D) None of these

   answer: D — None of these  
   explanation: Inserting a node in the middle of a doubly linked list changes 4 pointers (the new node's prev and next, plus the neighbours' links), and 4 is not offered.

3. **Which for loop has range of similar indexes of ‘i’ used in for(i=0; i<n; i++)?[ for(i=0; i<n; i++) লুপের সমান ইনডেক্স রেঞ্জ নিচের কোন লুপটিতে ব্যবহৃত হয়েছে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) for (i=n; i>0; i--)  
   (b) for (i=n-1; i>0; i--)  
   (c) for (i=0; i=0; i--)  
   (d) for (i=n-1; i>=0; i--)

   answer: d — for (i=n-1; i>=0; i--)  
   explanation: The original loop covers indexes 0 to n-1; this one counts down from n-1 to 0, so it visits the same set of values.

4. **A collection of objects that use common structure and a common behavior is known as—[ একই কাঠামো এবং একই আচরণ ব্যবহার করে এমন অবজেক্টের সংগ্রহকে কী বলা হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*  
   (a) Object  
   (b) Entity  
   (c) Instance  
   (d) Class

   answer: d — Class  
   explanation: A class is the blueprint that defines the common attributes and behaviour shared by all its objects.

5. **Who developed the C programming language?** *[nipu bhai mcq 24]*  
   (a) Bjarne Stroustrup  
   (b) James Gosling  
   (c) Dennis Ritchie  
   (d) Ray Boyce

   answer: c — Dennis Ritchie

6. **Which of the following languages does not need any translation?** *[Com (O-IT)-2020 nipu bhai mcq 24]*  
   (a) Machine language  
   (b) 4GL  
   (c) 3GL  
   (d) Assembly language

   answer: a — Machine language

7. **C কি ধরনের programming language?** *[BPSC-AP-2019 nipu bhai mcq 32], [BPSC-AP-2019 nipu bhai mcq 73]*  
   (a) Low level language  
   (b) Mid-level language  
   (c) High level  
   (d) None

   answer: b — Mid-level language

8. **Which is not true? The scope of a macro definition** *[nipu bhai mcq 34]*  
   (a) Cannot be beyond the file in which it is defined  
   (b) May be part of a file  
   (c) Is the entire program  
   (d) Excludes string of characters within double quotes

   answer: c — Is the entire program

9. **For C preprocessor, which of the following is/are true?** *[nipu bhai mcq 43]*  
   1. Takes care of conditional compilation.
   2. Takes care of macros.
   3. Takes care of includes files.
   4. Acts before compilation.

   (a) 1 and 2  
   (b) 3 only  
   (c) 1, 2 and 3  
   (d) All of these

   answer: d — All of these

10. **Choose the correct statements:** *[nipu bhai mcq 43]*  
   (a) Constant expressions are evaluated at compile time  
   (b) String constants can be concatenated at compile time  
   (c) Size of array must be known at compile time  
   (d) All of the above

   answer: d — All of the above

11. **The correct matching for the following pairs is** *[nipu bhai mcq 44]*  
   | List-I | List-II |
   | :--- | :--- |
   | A. Activation record | 1. Linking loader |
   | B. Location counter | 2. Garbage collection |
   | C. Reference counts | 3. Subroutine call |
   | D. Address relocation | 4. Assembler |

   Codes:

   (a) A-3, B-4, C-1,D-2  
   (b) A-4, B-3, C-1, D-2  
   (c) A-4, B-3, C-2, D-1  
   (d) A-3, B-4, C-2, D-1

   answer: d — A-3, B-4, C-2, D-1

12. **It is not advisable to use macros instead of functions because** *[nipu bhai mcq 62]*  
   (a) No type checking will be done and it increases the code size.  
   (b) Recursion is not possible.  
   (c) Pointers cannot be used with macro identifiers.  
   (d) All of the above

   answer: d — All of the above

13. **Use of macro instead of function is recommended** *[nipu bhai mcq 62]*  
   (a) When one wants to reduce the execution time.  
   (b) When there is a loop with a function call inside.  
   (c) When a function is called in many places in a program.  
   (d) In (a) and (b) above

   answer: d — In (a) and (b) above

14. **A file is preferable to an array of structures because** *[nipu bhai mcq 66]*  
   (a) File lives even after the program that created it terminates  
   (b) Memory space will not be wasted.  
   (c) There are many system tools to manipulate files.  
   (d) All of the above

   answer: d — All of the above

15. **In the C language** *[nipu bhai mcq 67]*  
   (a) At most one activation record exists between the current activation record and the activation record for the main.  
   (b) The number of activation records between the current activation record and the activation record for the main depends on the actual function calling sequence.  
   (c) The visibility of global variables depends on the actual function calling sequence.  
   (d) Recursion requires the activation record for the recursive function to be saved on a different stack before the recursive function can be called.

   answer: b — The number of activation records between the current activation record and the activation record for the main depends on the actual function calling sequence.

16. **The goal of structured programming is to** *[nipu bhai mcq 68]*  
   (a) Have well indented programs  
   (b) Be able to infer the flow of control from the compiled code  
   (c) Be able to infer the flow of control from the program text  
   (d) Avoid the use of GOTO statements

   answer: c — Be able to infer the flow of control from the program text

17. **If a file is opened in w+ mode then which is not possible?** *[nipu bhai mcq 68]*  
   (a) Appending is possible  
   (b) Reading is possible  
   (c) Writing is possible  
   (d) After write operation reading is possible without closing and re-opening.

   answer: a — Appending is possible

18. **If a file is opened in r+ mode then** *[nipu bhai mcq 68]*  
   1. Reading is possible.
   2. Writing is possible.
   3. It will be created if it does not exist.

   (a) 1 is true  
   (b) 1 and 3 are true  
   (c) 1 and 2 are true  
   (d) 1, 2 and 3 are true

   answer: c — 1 and 2 are true

19. **The contents of a file will be lost if it is opened in** *[nipu bhai mcq 68]*  
   (a) a mode  
   (b) w mode and w+ mode  
   (c) r+ mode  
   (d) a+ mode

   answer: d — a+ mode

20. **Which is false about ftell?** *[nipu bhai mcq 69]*  
   (a) Is a function  
   (b) Gives the current file position indicator  
   (c) Can be used to find the size of a file  
   (d) Is meant for checking whether a given file exists or not

   answer: d — Is meant for checking whether a given file exists or not

21. **Which of the following is true about fseek function** *[nipu bhai mcq 69]*  
   (a) It needs 2 arguments  
   (b) It makes the rewind function unnecessary  
   (c) It is meant for checking whether a given file exists or not  
   (d) It needs 1 argument

   answer: b — It makes the rewind function unnecessary

22. **Consider the following statements:** *[nipu bhai mcq 69]*  
   ```c
   #define hypotenuse (a, b) sqrt (a*a + b*b);
   ```
   The macro-call hypotenuse (a + 2, b + 3);

   (a) Finds the hypotenuse of a triangle with sides a + 2 and b+3  
   (b) Finds the square root of $(a + 2)^2 + (b + 3)^2$  
   (c) is invalid  
   (d) Finds the square root of 3\*a + 4\*b + 5

   answer: d — Finds the square root of 3\*a + 4\*b + 5

23. **For the previous question, which of the following macro-calls, will find the hypotenuse of a right angled triangle with sides a + 1 and b + 1?** *[nipu bhai mcq 69]*  
   (a) Hypotenuse (a + 1, b + 1)  
   (b) Hypotenuse (++a, ++b)  
   (c) Hypotenuse (a++, b++)  
   (d) None of the above

   answer: d — None of the above

24. **Faster access to non-local variables is achieved using an array of pointers to activation records called a** *[nipu bhai mcq 70]*  
   (a) Stack  
   (b) Display  
   (c) Heap  
   (d) Activation tree

   answer: d — Activation tree

25. **Who is known as the first computer programmer?** *[Com. (AP)-2020 nipu bhai mcq 74]*  
   (a) Alan Turing  
   (b) Ada Lovelace  
   (c) Charles Baddage  
   (d) None of this

   answer: b — Ada Lovelace

26. **Match the programming paradigms and languages given in the following table:** *[nipu bhai mcq 76]*  
   | List-I (Paradigms) | List-II (Languages) |
   | :--- | :--- |
   | I. Imperative | A. Prolog |
   | II. Object oriented | B. Lisp |
   | III. Functional | C. C. Fortran 77, Pascal |
   | IV. Logic | D. C++, Smalltalk, Java |

   Codes:

   (a) I-C, II-D, III-B, IV-A  
   (b) I-A, II-D, III-C, IV-B  
   (c) I-D, II-C, III-B, IV-A  
   (d) I-C, II-D, III-A, IV-B

27. **Which of the following comments are not true?** *[nipu bhai mcq 78]*  
   1. C provides no input-output features
   2. C provides no file access features
   3. C borrowed most of its ideas from BCPL
   4. C provides no features to manipulate composite objects

   (a) 1 only  
   (b) 1, 2 and 3  
   (c) 1, 2, 3 and 4  
   (d) None of these

28. **Any C program** *[nipu bhai mcq 78]*  
   (a) Must contain at least one function  
   (b) Need not contain any function  
   (c) Needs input data  
   (d) None of the above

29. **Preprocessing is typically done** *[nipu bhai mcq 79]*  
   (a) Either before or at the beginning of the compilation process  
   (b) After compilation but before execution  
   (c) After loading  
   (d) None of the above

30. **Which of the following comments about the preprocessor directive # are correct?** *[nipu bhai mcq 79]*  
   (a) It converts the formal argument in the macro definition into a string.  
   (b) It strips out redundant blanks.  
   (c) It concatenates adjacent strings, if any.  
   (d) All of the above

31. **In a program constant is defined** *[nipu bhai mcq 79]*  
   (a) Before main  
   (b) After main  
   (c) Anywhere, but starting on a new line  
   (d) None of the above

32. **Which of the following about conditional compilation is not true?** *[nipu bhai mcq 79]*  
   1. It is taken care of by the compiler.
   2. It is setting the complier option conditionally.
   3. It is compiling a program based on a condition.
   4. It is taken care of by the pre-processor.

   (a) 2 only  
   (b) 3 and 4 only  
   (c) 1 and 2  
   (d) All of these

33. **A common property of logic programming languages and functional languages is** *[nipu bhai mcq 86]*  
   (a) Both are procedural language  
   (b) Both are based on $\lambda$-calculus  
   (c) Both are declarative  
   (d) All of the above

34. **Early binding refers to a binding performed at compile time and late binding refers to a binding performed at execution time. Consider the following statements** *[nipu bhai mcq 86]*  
   (i) Static scope facilitates w1 bindings.
   (ii) Dynamic scope requires w2 bindings.
   (iii) Early bindings w3 execution efficiency.
   (iv) Late bindings w4 execution efficiency.
   The right choices of w1, w2, w3 and w4 (in that order) are

   (a) Early, late, decrease, increase  
   (b) Late, early, increase, decrease  
   (c) Late, early decrease, increase  
   (d) Early, late, increase, decrease

35. **What is meant by ‘a’ in the following C operation?** *[nipu bhai mcq 87]*  
   ```c
   fp = fopen("Random.txt", "a");
   ```

   (a) Attach  
   (b) Append  
   (c) Apprehend  
   (d) Add

36. **The (C) preprocessors are specified with _______ symbol.** *[nipu bhai mcq 87]*  
   (a) #  
   (b) $  
   (c) " "  
   (d) &

### Off-topic / Misplaced Questions (4)

1. **(a) Write a JavaScript function to validate an email.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 236]]*

   answer: Use a regular expression test inside a function, e.g. function validateEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e); }  
   explanation: The pattern requires a non-empty local part, one @, a domain, and a dot followed by a top-level domain of at least two characters; it returns true or false.

2. **What is the class and subnet mask if the subnet mask is 255.224.0.0? [ সাবনেট মাস্ক 255.224.0.0 হলে এর ক্লাস এবং মাস্ক বিট কত? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 348]]*  
   (A) Class A, 8  
   (B) Class A, 3  
   (C) Class B, 3  
   (D) Class B, 32

   answer: B — Class A, 3  
   explanation: The first octet 255 makes it Class A whose default mask is /8, and 224 = 11100000 adds 3 subnet bits, giving 255.224.0.0 = /11.

3. **Martin Cooper is known for his invention of— [ Martin Cooper কোন উদ্ভাবনের জন্য পরিচিত? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 499]]*  
   (a) Digital Camera  
   (b) X-ray  
   (c) Mobile Phone  
   (d) Telephone

   answer: c — Mobile Phone  
   explanation: Martin Cooper of Motorola made the first handheld mobile phone call in 1973.

4. **What is the main goal of reinforcement learning?[ রিইনফোর্সমেন্ট লার্নিং (Reinforcement learning) এর প্রধান লক্ষ্য কী? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 502]]*  
   (a) To classify data into categories  
   (b) To optimize a system for maximum efficiency  
   (c) To make prediction based on historical data  
   (d) To learn optimal actions through trial and error

   answer: d — To learn optimal actions through trial and error  
   explanation: A reinforcement learning agent explores an environment and uses reward and penalty signals to discover the actions that maximise long-term reward.

## Data Types & Variables (40)

1. **What is the minimum value that can be stored accurately in a 32-bit signed integer of C programming language?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 179 (ET: N/A)]*  
   a) 0  
   b) -2^{31}  
   c) -2^{31}-1  
   d) -2^{32}

   answer: b — -2^31  
   explanation: A 32-bit signed int in two's complement spans -2³¹ to 2³¹-1, so the minimum is -2147483648.

2. **What is the maximum value that can be stored in a 32-bit signed integer of C language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   a) 10^{32}  
   b) 2^{32}  
   c) 2^{32}-1  
   d) 2^{31}-1

   answer: d — 2^31-1  
   explanation: One bit holds the sign, leaving 31 value bits, so the largest value is 2³¹-1 = 2147483647.

3. **C programming এ নিচের কোনটি Invalid variable name?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC-AP-2019 nipu bhai mcq 33]*  
   A) Average  
   B) No#of-students  
   C) Xyz  
   D) y23z

   answer: B — No#of-students  
   explanation: Identifiers may use only letters, digits and underscore and cannot start with a digit; # and - are not allowed.

4. **C কী ধরনের programming language?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Low level language  
   B) Mid-level language  
   C) High level language  
   D) None of these

   answer: B — Mid-level language  
   explanation: C is conventionally classed as a middle-level language because it has high-level structure yet also allows low-level work with pointers and bit operations.

5. **নিচের কোনটি C ভাষার Keyword নয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC-AP-2019 nipu bhai mcq 33]*  
   A) struct  
   B) int  
   C) star  
   D) float

   answer: C — star  
   explanation: struct, int and float are reserved C keywords; star is not, so it can be used as an identifier.

6. **C programming language এ নিচের কোনটিকে "if" দিয়ে Replace করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) switch  
   B) structure  
   C) return  
   D) for

   answer: A — switch  
   explanation: Any switch can be rewritten as a chain of if-else statements testing the same expression against each case value.

7. **Suppose a C program has floating constant 1.414, what's the best way to convert it as a float data type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined (O-IT/ICT)-2019 nipu bhai mcq 74]*  
    A) (float)1.414  
    B) float (1.414)  
    C) 1.414f or 1.414F  
    D) None of these  

    answer: C — 1.414f or 1.414F  
    explanation: An unsuffixed floating constant is a double; the f or F suffix makes it a float without a cast.

8. **Consider the following variable declarations and definitions in C: (i) int var_9=1 (ii) int 9_var=2 (iii) int _=3. Choose the correct statement w.r.t above variables.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)]*  
    A) Both (i) and (ii) are valid  
    B) Only (i) is valid  
    C) Both (i) and (iii) are valid  
    D) All of these

    answer: C — Both (i) and (iii) are valid  
    explanation: An identifier cannot begin with a digit but _ alone is legal. So (i) and (iii) are valid, but (ii) is not.

8. **Variable which use same name in whole program and in its all routines thus best classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*  
   A) middle variable  
   B) default variable  
   C) local variable  
   D) global variable

   answer: D — global variable  
   explanation: A global variable is declared outside every function, so the same name is visible to the whole program and all its routines.

9. **Which format specifier is used for typing double data?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) %f  
   B) %lf  
   C) %d  
   D) %s

   answer: B — %lf  
   explanation: scanf needs %lf for a double; %f reads a float.

10. **Which one of the following is not a valid identifier?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
    A) _compact  
    B) compact  
    C) com-pact  
    D) com_pact  

    answer: C — com-pact  
    explanation: A hyphen is not allowed in an identifier — only letters, digits and underscore, and it may not start with a digit.

10.1. **Consider the following code**
    ```c
    #include<stdio.h>
    int main (int argc, char *argv[]){
    return 0;
    }
    ```
    **What is the maximum length of character array argv in the above code?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
    A) 0  
    B) 1  
    C) Undefined  
    D) -1  

    answer: C — Undefined  
    explanation: The length of the array depends on the command line arguments passed to the program, so it is undefined at compile time.

10.2. **Which is the value of “d” after this line of code has been executed?**
    `double d=Math.round(2.5+Math.random());` *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
    A) 2  
    B) 2.5  
    C) 3  
    D) 4

    answer: C — 3  
    explanation: Math.random() returns a value between 0.0 and 1.0. So 2.5 + Math.random() is between 2.5 and 3.5. Math.round() rounds it to the nearest integer, which will be 3.

11. **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) /*+-  
   B) *-/+  
   C) +-/*  
   D) /*+-

   answer: A — /*+-  
   explanation: / and * bind tightest and share a level, then + and -, so the order is / * + - (option D repeats the same text).

12. **The value 9.87 to 10 when use?** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)]*  
   A) floor ()  
   B) ceil ()  
   C) both A & B  
   D) None

   answer: B — ceil ()  
   explanation: ceil() rounds up to the next whole number, turning 9.87 into 10; floor() would give 9.

13. **Hungarian notation is used to ________.** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Design system manual  
   B) Design user manual  
   C) Define name of the variable  
   D) All

   answer: C — Define name of the variable  
   explanation: Hungarian notation prefixes a variable's name with a short tag for its type or purpose, such as iCount or szName.

14. **Which of the following is not derived data type in C?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. Function  
   b. Pointer  
   c. Enumeration  
   d. Array

   answer: c — Enumeration  
   explanation: Arrays, pointers and functions are derived types built from basic types, while enum is a user-defined type.

15. **Which datatype stores whole numbers in C?** *[BPSC AP/AME 29-10-2026]*  
    ক) float  
    খ) double  
    গ) char  
    ঘ) int

    answer: ঘ — int  
    explanation: C প্রোগ্রামিং ভাষায় পূর্ণসংখ্যা (whole numbers / integers) সংরক্ষণের জন্য `int` ডেটাটাইপ ব্যবহৃত হয়। `float` ও `double` ভগ্নাংশ সংখ্যার জন্য এবং `char` ক্যারেক্টারের জন্য ব্যবহৃত হয়।

16. **Which one is a valid variable name in C?** *[BPSC AP/AME 29-10-2026]*  
    ক) 2value  
    খ) int  
    গ) total-marks  
    ঘ) First-name

    answer: ঘ — First-name  
    explanation: C-তে ভেরিয়েবল নাম অক্ষর বা আন্ডারস্কোর (`_`) দিয়ে শুরু হতে হবে, কীওয়ার্ড হওয়া যাবে না এবং হাইফেন (`-`) থাকা যাবে না। `2value` সংখ্যা দিয়ে শুরু ও `int` কীওয়ার্ড হওয়ায় অবৈধ; প্রশ্নের `(ঘ) First-name` আসলে মুদ্রণজনিত ত্রুটিতে `First_name`-এর পরিবর্তে এসেছে।

18. **Which of the following is true for variable names in C?** *[nipu bhai mcq 32]*  
   (a) They can contain alphanumeric characters as well as special characters  
   (b) It is not an error to declare a variable to be one of the keywords(like goto, static)  
   (c) Variable names cannot start with a digit  
   (d) Variable can be of any length

   answer: c — Variable names cannot start with a digit

19. **How many bits are absolutely necessary to store an ASCII character?** *[nipu bhai mcq 33]*  
   (a) 7  
   (b) 8  
   (c) 16  
   (d) 15

   answer: a — 7

20. **‘b’ এর ASCII value কত?** *[BPSC-AP-2019 nipu bhai mcq 33]*  
   (a) 66  
   (b) 98  
   (c) 3000  
   (d) 1

   answer: b — 98

21. **If 7 bits are used to store a character, the percentage reduction of needed storage will be** *[nipu bhai mcq 33]*  
   (a) 22.5  
   (b) 2.5  
   (c) 8  
   (d) 12.5

   answer: d — 12.5

22. **Choose the correct comments: In a bit-field** *[nipu bhai mcq 33]*  
   (a) A field can be un-named  
   (b) A field can be of width 0  
   (c) If a field is un-named, its width must not be zero  
   (d) A field must have a name

   answer: a, b — A field can be un-named; A field can be of width 0

23. **The declaration : int x: 4; means** *[nipu bhai mcq 33]*  
   (a) x is a four digit integer  
   (b) x cannot be greater than a four digit integer  
   (c) x is four-bit integer  
   (d) None of the above

   answer: c — x is four-bit integer

24. **Bit-fields will be accommodated in a word** *[nipu bhai mcq 33]*  
   (a) From left to right  
   (b) From right to left  
   (c) In a way that depends on the implementation  
   (d) None of the above

   answer: c — In a way that depends on the implementation

25. **Choose the correct statements:** *[nipu bhai mcq 43]*  
   (a) Casting refers to implicit type conversion  
   (b) Coercion refers to implicit type conversion  
   (c) Casting refers to explicit type conversion  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)

26. **Choose the correct statements:** *[nipu bhai mcq 66]*  
   (a) Enum variables can be assigned new values.  
   (b) Enum variables can be compared.  
   (c) Use of enumeration enhances the logical clarity of a program, Although it does not increase the power of C.  
   (d) All of the above

   answer: d — All of the above

27. **The declaration** *[nipu bhai mcq 66]*  
   ```c
   enum cities
       { barisal, jessore, natore = 1, jeru)
   ```
   assign the value 1 to

   (a) barisal  
   (b) natore  
   (c) barisal and natore  
   (d) jessore and natore

   answer: d — jessore and natore

28. **Bit field** *[nipu bhai mcq 69]*  
   (a) Is a field having many sub-fields  
   (b) Is a structure declaring the sizes of the members in terms of bits  
   (c) Is a member of a structure whose size is specified in terms of bits  
   (d) None of the above

   answer: c — Is a member of a structure whose size is specified in terms of bits

29. **A computer system needs to store 100 different symbols. In this case, how many bits of data is required for each symbol?** *[NPCBL-ET(Software)-2023 nipu bhai mcq 73]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 7

   answer: d — 7

30. **What is the maximum value that can be stored in a 32-bit signed integer of C language?** *[Com. (AP)-2020 nipu bhai mcq 74]*  
   (a) 10^32  
   (b) 2^32  
   (c) 2^32  
   (d) 2^31 - 1

   answer: d — 2^31 - 1

31. **Which of the declaration is correct?** *[Combined(O-IT/ICT)-2019 nipu bhai mcq 74]*  
   (a) int length  
   (b) char int  
   (c) int long  
   (d) float double

   answer: a — int length

32. **Which of the following doesn't require an & for the input in scanf()?** *[Combined(AP)-2018 nipu bhai mcq 74]*  
   (a) char name[10];  
   (b) int name[10];  
   (c) float name[10];  
   (d) double name[10];

   answer: a — char name[10];

33. **Which Format Specifier is used for typing double data type?** *[nipu bhai mcq 75]*  
   (a) %f  
   (b) %1f  
   (c) %d  
   (d) %s

   answer: b — %1f

34. **Which of the following are not keywords in C?** *[nipu bhai mcq 78]*  
   (a) printf  
   (b) main  
   (c) IF  
   (d) None of these

35. **If integer needs two bytes of storage, then maximum value of an unsigned integer is** *[nipu bhai mcq 79]*  
   (a) $2^{16} - 1$  
   (b) $2^{15} - 1$  
   (c) $2^{16}$  
   (d) $2^{15}$

36. **If integer needs two bytes of storage, then maximum value of a signed integer is** *[nipu bhai mcq 79]*  
   (a) $2^{16} - 1$  
   (b) $2^{15} - 1$  
   (c) $2^{16}$  
   (d) $2^{15}$

37. **Choose the false statements:** *[nipu bhai mcq 80]*  
   (a) An identifier may start with an underscore  
   (b) An identifier any end with an underscore  
   (c) If is a valid identifier  
   (d) The number of significant characters in an identifier is implementation dependent

38. **int i = 5; is a statement in a C program. Which of the following are true?** *[nipu bhai mcq 80]*  
   (a) During execution, value of i may change but not its address  
   (b) During execution both the address and value may change  
   (c) Repeated execution may result in different addresses for i  
   (d) i may not have an associated address

39. **What is the sizeof(char) in a 32-bit C compiler?** *[nipu bhai mcq 87]*  
   (a) 1 bit  
   (b) 2 bits  
   (c) 1 Byte  
   (d) 2 Bytes

40. **What will be the output of the following C code?** *[nipu bhai mcq 87]*  
   ```c
   #include <stdio.h>
   int main()
   {
       signed char chr;
       chr = 128;
       printf("%d\n", chr);
       return 0;
   }
   ```

   (a) 128  
   (b) -128  
   (c) Depends on the compiler  
   (d) None of the mentioned

## Control Statements & Loops (38)

1. **Which of the following statements about the "do while" loop is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*  
   a) The condition is checked before the loop body is executed for the first time.  
   b) The loop body is guaranteed to execute at least once.  
   c) The loop condition must always be false for the loop to execute.  
   d) The "do while" loop and "while" loop have identical behavior in all cases.

   answer: b — The loop body is guaranteed to execute at least once  
   explanation: A do-while tests its condition after the body, so the body always runs once even if the condition is false.

2. **Which for loop has range of similar indexes of 'i' used in for (i = 0; i < n; i++)?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) for (i= n; i>0; i--)  
   (b) for (i=n-1; i>0; i--)  
   (c) for (i = 0; i = 0; i--)  
   (d) for (i=n-1; i>-1; i--)

   answer: d — for (i=n-1; i>-1; i--)  
   explanation: The original loop covers i = 0 to n-1; this one runs i from n-1 down to 0, so it touches exactly the same index values.

3. **Consider int i=0; Then which of the following is not an infinite loop?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) for(;;){}  
   b) while ( ){}  
   c) while ( ++i<0) { --i;}  
   d) do {++i; while(--i<=0);

   answer: c — while ( ++i<0) { --i;}  
   explanation: With i starting at 0, ++i makes it 1 and 1<0 is false, so the loop body never runs at all.

4. **Which keyword is used to skip the rest of a loop and carry on from the top of the loop again?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL-2023 nipu bhai mcq 42], [NPCBL-ET(Software)-2023 nipu bhai mcq 74]*  
   a) Break  
   b) resume  
   c) continue  
   d) skip

   answer: c — continue  
   explanation: continue abandons the rest of the current iteration and jumps to the next one; break leaves the loop entirely.

5. **What can be used to terminate for(;;)?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** break statement

   answer: break statement  
   explanation: for(;;) has no exit condition, so a break inside the body (or a return/goto) is what ends it.

6. **The ________ loop is especially useful when you process a menu selection?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*  
   a) while  
   b) do-while  
   c) for  
   d) switch

   answer: b — do-while  
   explanation: A menu must be displayed once before the user can choose, and do-while runs the body before testing, so it fits naturally.

7. **C programming Language এ কোনো loop থেকে তৎক্ষণাৎ বের করার জন্য উল্লেখিত কোনটি ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) break  
   B) switch  
   C) continue  
   D) if

   answer: A — break  
   explanation: break immediately exits the innermost loop or switch and continues after it.

8. **Which Control statement can be executed at least once?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) While  
   B) For  
   C) do-while  
   D) None of the above

   answer: C — do-while  
   explanation: Only do-while checks its condition after the body, so it always executes at least one time.

9. **Which of the following cannot be checked in a switch-case statement?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Character  
   B) Integer  
   C) Float  
   D) None of above

   answer: C — Float  
   explanation: switch needs an integral or enum expression; float and double are not allowed as case selectors.

10. **Which control statement can be executed at least once?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [ICB(AP)2017 nipu bhai mcq 75]*  
   A) While  
   B) for  
   C) do-while  
   D) All of the above

   answer: C — do-while  
   explanation: The do-while body runs before the condition is tested, guaranteeing one execution.

11. **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
    A) /*+-  
    B) *-/+  
    C) +-/*  
    D) /*+-  

    answer: A — /*+-  
    explanation: In C, * and / share the highest precedence here, then + and -, so the order is / * + - (option D is the same text).

12. **Consider the following code**
    ```c
    #include<stdio.h>
    int main (int argc, char *argv[]){
    return 0;}
    ```
    **What is the maximum length of character array argv in the above code?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
    A) 0  
    B) 1  
    C) Undefined  
    D) -1  

    answer: C — Undefined  
    explanation: The length of the array depends on the command line arguments passed to the program, so it is undefined at compile time.

13. **Which is the value of “d” after this line of code has been executed?**
    `double d = Math.round(2.5+math.random());` *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
    A) 2  
    B) 2.5  
    C) 3  
    D) 4

    answer: C — 3  
    explanation: math.random() returns a value between 0.0 and 1.0. So 2.5 + math.random() is between 2.5 and 3.5. Math.round() rounds it to the nearest integer, which will be 3.

12. **What is an example of iteration in C?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined(AP)-2018 nipu bhai mcq 74]*  
   A) for  
   B) while  
   C) do-while  
   D) all of the above

   answer: D — all of the above  
   explanation: for, while and do-while are all iteration (looping) constructs in C.

13. **Which of the following format is a correct format for declaration of function?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) return-type function-name (argument type);  
   B) return-type function-name (argument type) {}  
   C) return-type (argument type) function-name;  
   D) return-type {} function-name

   answer: A — return-type function-name (argument type);  
   explanation: A function declaration (prototype) states the return type, name and parameter types and ends with a semicolon; the version with {} is a definition.

14. **What are the final values of a and c in the following C statement? (initialize value a=2, c=1) c=c? c=2:a=0;** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
   A) a=0, c=0  
   B) a=2, c=2  
   C) a=2, c=2  
   D) a=1, c=2

   answer: B — a=2, c=2  
   explanation: c is 1, which is true, so the conditional takes the first branch and sets c = 2; a is never touched and stays 2.

15. **Which of the following doesn’t require an ‘&’ for the input in scanf ( ) ?** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
   A) char name [10];  
   B) int name [10];  
   C) float name[10];  
   D) double name [10];

   answer: A — char name [10];  
   explanation: For %s the array name already decays to the address of its first element, so scanf("%s", name) needs no &.

16. **Which are the keywords of structured programming?** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*  
   A) Keywords  
   B) Constant  
   C) volatile  
   D) Above all

   answer: D — Above all  
   explanation: The exam key treats keywords, constants and storage qualifiers such as volatile as all belonging to structured C programming.

17. **Which loop executes at least once?** *[BPSC AP/AME 29-10-2026]*  
    ক) for  
    খ) while  
    গ) do while  
    ঘ) for each

    answer: গ — do while  
    explanation: `do-while` লুপে শর্ত (condition) লুপ বডির শেষে পরীক্ষা করা হয়, তাই শর্ত মিথ্যা হলেও লুপটি অন্তত একবার (at least once) অবশ্যই নির্বাহ হয়। `for` ও `while` হলো entry-controlled লুপ।

20. **Unrestricted use of goto is harmful, because it** *[nipu bhai mcq 173]*  
   (a) Makes debugging difficult  
   (b) Increases the running time of programs  
   (c) Increases memory requirement of programs  
   (d) Results in the compiler generating longer machine code

   answer: a — Makes debugging difficult

21. **Which loop is guaranteed to execute at least once?** *[Com. Bank(Ofc. IT)-2026 nipu bhai mcq 42], [Com. Bank(Ofc. IT)-2026 nipu bhai mcq 73]*  
   (a) for  
   (b) while  
   (c) do...while  
   (d) None of the above

   answer: c — do...while

22. **C programming language এ নিচের কোনটিকে “if” দিয়ে Replace করা যায়?** *[BPSC-AP-2019 nipu bhai mcq 42]*  
   (a) switch  
   (b) structure  
   (c) return  
   (d) for

   answer: a — switch

23. **An unrestricted use of the "goto" statement is harmful because** *[nipu bhai mcq 45]*  
   (a) It makes it more difficult to verify programs  
   (b) It increases the running time of the programs  
   (c) It increases the memory required for the programs  
   (d) It results in the compiler generating longer machine code

   answer: a — It makes it more difficult to verify programs

24. **C programming Language এ কোনো loop থেকে তৎক্ষণাৎ বের করার জন্য উল্লিখিত কোনটি ব্যবহৃত হয়?** *[BPSC-ANE-2019 nipu bhai mcq 45], [BPSC-ANE-2019 nipu bhai mcq 73]*  
   (a) break  
   (b) switch  
   (c) continue  
   (d) if

   answer: a — break

25. **What does the continue statement do inside a loop?** *[49th BCS Special nipu bhai mcq 45], [49th BCS Special nipu bhai mcq 73]*  
   (a) Exits the loop entirely  
   (b) Terminates the program  
   (c) Re-execute the loop twice  
   (d) Skip the rest of the current iteration and move to the next

   answer: d — Skip the rest of the current iteration and move to the next

26. **Which of the following is/are syntactically correct?** *[nipu bhai mcq 45]*  
   (a) for ();  
   (b) for (;);  
   (c) for (,);  
   (d) for (;;);

   answer: d — for (;;);

27. **In a for loop, if the condition is missing, then, which of the following is true** *[nipu bhai mcq 45]*  
   (a) It is assumed to be present and taken to be false by a goto state.  
   (b) It is assumed to be present and taken to be true and infinite loop can not be avoided by a continue statement.  
   (c) It results in a syntax error, infinite loop cannot be avoided by a return statement.  
   (d) Execution will be terminated abruptly; an infinite loop cannot be avoided by a break statement.

   answer: b — It is assumed to be present and taken to be true and infinite loop can not be avoided by a continue statement.

28. **Which of the following comments about for loop are correct?** *[nipu bhai mcq 46]*  
   1. Index value is retained outside the loop.
   2. Index value can be changed from within the loop.
   3. goto can be used to jump, out of loop.
   4. Body of the loop can be empty.

   (a) 1 and 2  
   (b) 2, 3 and 4  
   (c) All are correct  
   (d) None are correct

   answer: c — All are correct

29. **Which of the following comments about for loop are correct?** *[nipu bhai mcq 46]*  
   1. Using break is equivalent to using a goto that jumps to the statement immediately following the loop.
   2. Continue is used to by-pass the remainder of the current pass of the loop.
   3. If comma operator is used, then the value returned is the value of the right operand.
   4. It can always be replaced by a while loop.

   (a) 1 and 2  
   (b) 2, 3 and 4  
   (c) All are correct  
   (d) None are correct

   answer: c — All are correct

30. **Consider the following program fragment:** *[nipu bhai mcq 46]*  
   ```c
   if (a > b)
   if (b > c)
       S1;
   else S2;
   ```
   $S_2$ will be executed if

   (a) a <= b  
   (b) b > c  
   (c) b <= c and a <= b  
   (d) a > b and b <= c

   answer: d — a > b and b <= c

31. **If switch feature is used, then** *[nipu bhai mcq 46]*  
   (a) Default case must be present  
   (b) Default case, if used, should be the last case  
   (c) Default case, if used, can be placed anywhere.  
   (d) None of the above.

   answer: c — Default case, if used, can be placed anywhere.

32. **How many times will the loop iterate?** *[NPCBL-2023 nipu bhai mcq 47], [NPCBL-ET(Software)-2023 nipu bhai mcq 74]*  
   ```c
   for (i=0; i!= 11; i+=2)
   printf(" i= %d\n", i) ;
   ```

   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

   answer: d — infinite

33. **Which for loop has range of similar indexes of 'i' used in for (i = 0; i < n; i++)?** *[officer IT-2024 nipu bhai mcq 47]*  
   (a) for (i= n; i>0; i--)  
   (b) for (i= n; i >= 0; i --)  
   (c) for (i=n-1; i>0; i --)  
   (d) for (i=n-1; i>-1; i --)

   answer: d — for (i=n-1; i>-1; i --)

34. **Consider int i = 0; Then which of the following is not an infinite loop?** *[NPCBL-2023 nipu bhai mcq 47]*  
   (a) for(;;) { }  
   (b) while() { }  
   (c) while( ++i<=0 ) { --i;}  
   (d) do{++i;} while( --i<= 0) ;

   answer: d — do{++i;} while( --i<= 0) ;

35. **What will be the output of the following "C" code fragment?** *[NPCBL-2023 nipu bhai mcq 47], [NPCBL-ET(Software)-2023 nipu bhai mcq 74]*  
   ```c
   x = 0;
   while (x <100)
   x += 2;
   print(x) ;
   ```

   (a) 99  
   (b) 100  
   (c) 101  
   (d) 98

   answer: b — 100

36. **Consider int i = 0; Then which of the following is not an infinite loop?** *[NPCBL-ET(Software)-2023 nipu bhai mcq 73]*  
   (a) for(;;) { }  
   (b) while() { }  
   (c) while( ++i<= 0 ) { --i;}  
   (d) do{ ++i; while( --i<= 0);

   answer: d — do{ ++i; while( --i<= 0);

37. **Which of the following cannot be checked in a switch-case statement?** *[ICB(AP)2017 nipu bhai mcq 75]*  
   (a) Character  
   (b) Integer  
   (c) Float  
   (d) None of the above

   answer: c — Float

38. **Choose the correct statement:** *[nipu bhai mcq 79]*  
   (a) Use of goto enhances the logical clarity of a code  
   (b) Use of goto makes the debugging task easier  
   (c) Use goto when you want to jump out of a nested loop  
   (d) Never use goto

## Operators & Expressions (31)

1. **Let x be an integer which can take a value of 0 or 1. The statement if (x==0) x=1; else x=0; is equivalent to which of the following?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)]*  
   A) x=1+x  
   B) x=1-x  
   C) x=x-1  
   D) x=1%x

   answer: B — x=1-x  
   explanation: With x limited to 0 or 1, 1-x flips 0 to 1 and 1 to 0, exactly what the if-else does.

2. **For a given integer, which of the following operators can be used to set and reset a particular bit respectively?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)]*  
   A) | and &  
   B) && and ||  
   C) & and |  
   D) || and &&

   answer: A — | and &  
   explanation: OR with a mask (x | 1<<n) turns a bit on, and AND with the inverted mask (x & ~(1<<n)) turns it off.

3. **Which of the declaration is correct?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) int length;  
   B) char int  
   C) int long;  
   D) float double;

   answer: A — int length;  
   explanation: A declaration needs a type followed by an identifier; char int, int long; and float double; are not valid declarations.

4. **What is the precedence of arithmetic operators (from highest to lowest)?** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)]*  
   A) %, +, /, *, -  
   B) +, -, %, *, /  
   C) %, +, -, *, /  
   D) %, *, /, +, -

   answer: D — %, *, /, +, -  
   explanation: %, * and / share the highest precedence level, and + and - come below them.

5. **Which is logical operator?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [nipu bhai mcq 75]*  
   A) +  
   B) >=  
   C) AND  
   D) <<

   answer: C — AND  
   explanation: AND is a logical operator; + is arithmetic, >= is relational and << is a bitwise shift.

6. **Which of the following will not increase the value of variable c by 1?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*  
   A) c++  
   B) c = c + 1  
   C) c + 1 >= c  
   D) c += 1

   answer: C — c + 1 >= c  
   explanation: That line only evaluates a comparison and throws the result away — c is never assigned, so its value does not change.

7. **The escape sequence “\b” in C programming is -----** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Backspace  
   B) Next Line  
   C) Tab  
   D) None of these

   answer: A — Backspace  
   explanation: \b moves the cursor one position back; \n is newline and \t is tab.

8. **What is not the kind of data type?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Logical  
   B) Text  
   C) Number  
   D) Currency

   answer: D — Currency  
   explanation: Logical, text and number are the basic categories of data, while currency is a formatted number rather than a distinct kind of data type. 

9. **Which keyword is used in C language?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*  
   A) ing  
   B) for  
   C) select  
   D) href

   answer: B — for  
   explanation: for is a C keyword; ing, select and href are not part of the C language.

10. **Find out the error in following block of code: if (x=100) cout<<"x is 100";** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. 100 should be enclosed in quotations  
   b. There is no semicolon at the end of first line  
   c. Equals to operator mistake  
   d. Variable x should not be inside quotation

   answer: c — Equals to operator mistake  
   explanation: x=100 is an assignment that is always true; comparison needs the == operator.

11. **Which of the following is not a logical operator?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. &  
   b. &&  
   c. ||  
   d. |

   answer: a — &  
   explanation: & is bitwise AND, not a logical operator — the logical ones are && and ||. Note | is also bitwise, so the option set is loose.

12. **Which operator is used for assignment in C/C++ programming language?** *[BPSC AP/AME 29-10-2026]*  
    ক) =  
    খ) ==  
    গ) !=  
    ঘ) <=

    answer: ক — =  
    explanation: C/C++ প্রোগ্রামিং ভাষায় কোনো ভেরিয়েবলে মান নির্ধারণ (assignment) করতে `=` অপারেটর ব্যবহৃত হয়। `==` হলো equality comparison অপারেটর, `!=` হলো not-equal এবং `<=` হলো less-than-or-equal অপারেটর।

13. **What is the value of 5%2 in C?** *[BPSC AP/AME 29-10-2026]*  
    ক) 0  
    খ) 1  
    গ) 2  
    ঘ) 2.5

    answer: খ — 1  
    explanation: C-তে `%` হলো modulus অপারেটর যা ভাগশেষ প্রদান করে। $5 \div 2$ করলে ভাগফল $2$ এবং ভাগশেষ $1$ হয়, তাই `5 % 2` এর মান `1`।

14. **a << 1 is equivalent to** *[nipu bhai mcq 34]*  
   (a) Multiplying a by 2  
   (b) Dividing a by 2  
   (c) Adding 2 to a  
   (d) None of these

   answer: a — Multiplying a by 2

15. **The most significant bit will be lost in which of the following operations?** *[nipu bhai mcq 34]*  
   (a) >>  
   (b) Complementation  
   (c) <<  
   (d) None of these

   answer: c — <<

16. **In an expression involving || operator, evaluation** *[nipu bhai mcq 43]*  
   1. Will be stopped if one of its components evaluates to false.
   2. If one of its components evaluates to true then run or result.
   3. Takes place from right to left.
   4. Takes place from left to right.

   (a) 1 and 3  
   (b) 2 and 4  
   (c) 3 and 4  
   (d) All of these

   answer: b — 2 and 4

17. **What does the following code do?** *[nipu bhai mcq 62]*  
   ```
   var a, b: integer;
   begin
   a := a + b;
   b := a - b;
   a := a - b;
   end;
   ```

   (a) Exchanges (a) and (b)  
   (b) Doubles (a) and stores in (b)  
   (c) Doubles (b) and stores in (a)  
   (d) Leaves (a) and (b) unchanged

   answer: a — Exchanges (a) and (b)

18. **Let x be an integer which can take a value of 0 or 1.** *[nipu bhai mcq 63]*  
   The statement
   ```c
   if (x == 0) x = 1;
   else x = 0;
   ```
   is equivalent to which one of the following?

   (a) x = 1 + x;  
   (b) x = 1-x;  
   (c) x = x -1;  
   (d) x = 1% x;

   answer: b — x = 1-x;

19. **The order in which actual arguments are evaluated in a function call** *[nipu bhai mcq 66]*  
   (a) Is from the left  
   (b) Is from the right.  
   (c) Is compiler-dependent  
   (d) None of the above

   answer: c — Is compiler-dependent

20. **int C = 10; System.out.println(C--); gives a output of ----** *[Combined(SO-IT/ICT)-2018 nipu bhai mcq 74]*  
   (a) 10  
   (b) 11  
   (c) 9  
   (d) 8

   answer: a — 10

21. **What is the final values of a and c in the following C statement?** *[Combined(AP)2018 nipu bhai mcq 75]*  
   ```c
   (initialize value a = 2,c = 1) c = c? a = 0:2;
   ```

   (a) a = 0,c = 0  
   (b) a = 2, c = 2  
   (c) a = 2,c = 2  
   (d) a = 1,c = 2

   answer: a — a = 0,c = 0

22. **Which of the following will not increase the value of variable c by 1?** *[BREB 2016 nipu bhai mcq 75]*  
   (a) C++  
   (b) C = C + 1  
   (c) C + 1 >= C  
   (d) C += 1

   answer: c — C + 1 >= C

23. **What will be the value of the following assignment expression?** *[nipu bhai mcq 76]*  
   ```c
   (x = foo())!= 1 considering foo() returns 2
   ```

   (a) 2  
   (b) True  
   (c) 1  
   (d) 0

24. **Which combination of the integer variables x, y and z makes the variable a get the value 4 in the following expression?** *[nipu bhai mcq 76]*  
   ```c
   a = (x > y)? ((x > z)? x : z): ((y > z)? y : z)
   ```

   (a) x = 3, y = 4, z = 2  
   (b) x = 6, y = 5, z = 3  
   (c) x = 6, y = 3,z = 5  
   (d) x = 5, y = 4, z = 5

25. **The minimum number of temporary variables needed to swap the contents of two variables is** *[nipu bhai mcq 79]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 0

26. **The purpose of the following program fragment** *[nipu bhai mcq 79]*  
   ```c
   b = s + b;
   s = b - s
   b = b - s
   ```
   Where s, be are two integers is to

   (a) Transfer the contents of s to b  
   (b) Transfer the contents of b to s  
   (c) Exchange (swap) the contents of s and b  
   (d) Negate the contents of s and b

27. **Let a, b be two positive integers. Which of the following options correctly relates / and %?** *[nipu bhai mcq 81]*  
   (a) b= (a/b) b + a%b  
   (b) a = (a/b) b + a%b  
   (c) b= (8%) b + a/b  
   (d) a (a% b)+ a/b

28. **If y is of integer type then the expressions:** *[nipu bhai mcq 81]*  
   $3 \times (y - 8)/9$ and $(y - 8)/9 \times 3$.

   (a) Must yield the same value  
   (b) Must yield different values  
   (c) May or may not yield the same value  
   (d) None of the above

29. **The following code fragment:** *[nipu bhai mcq 81]*  
   ```c
   int x, y = 2, z, a;
   x = (y* = 2) + (z = a = y);
   printf("%d", x);
   ```

   (a) Prints 8  
   (b) Prints 6  
   (c) Prints 6 or 8 depending on the compiler implementation  
   (d) Is syntactically wrong

30. **The expression 5-2-3 5-2 will evaluate to 18, if** *[nipu bhai mcq 81]*  
   (a) - is left associative and \* has precedence over -  
   (b) - is right associative and \* has precedence over -  
   (c) - is right associative and - has precedence over\*  
   (d) - is left associative and - has precedence over \*

31. **Choose the correct statements:** *[nipu bhai mcq 81]*  
   (a) O represents a false condition.  
   (b) Non-zero value represents a false condition.  
   (c) 1 represents a false condition.  
   (d) Anything that is not 1, represents a false condition.

## Pointers & Memory Allocation (29)

1. **Address stored in the pointer variable is of type ______** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) Integer  
   b) Float  
   c) Character  
   d) Double

   answer: a — Integer  
   explanation: A memory address is a whole number, so whatever the pointer points to, the address it stores is an unsigned integer value.

2. **Address variable রাখা যায় কোনটিতে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Break  
   B) Int  
   C) Pointer  
   D) Float

   answer: C — Pointer  
   explanation: A pointer is the variable type designed to hold the memory address of another variable.

3. **C-programming এ address রাখার জন্য কোনটি সাধারণত ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)], [BPSC-ANE-2019 nipu bhai mcq 58], [BPSC-ANE-2019 nipu bhai mcq 73]*  
   A) break  
   B) pointer  
   C) char  
   D) float

   answer: B — pointer  
   explanation: In C an address is stored in a pointer variable, declared with * such as int *p.

4. **What is the following declaration for? int (*a)[10];** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Pointer to an array of 10 integers  
   (b) Array of 10 function Pointers returning integer  
   (c) A pointer of to function returning an array to 10 integers  
   (d) Array of 10 integers pointers

   answer: a — Pointer to an array of 10 integers  
   explanation: The parentheses bind * to a first, so a is a pointer, and it points to an array of 10 ints; without them int *a[10] would be an array of 10 pointers.

5. **Which header file should be included to use functions like malloc() and calloc()?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. memory.h  
   b. stdlib.h  
   c. string.h  
   d. dos.h

   answer: b — stdlib.h  
   explanation: malloc, calloc, realloc and free are all declared in stdlib.h.

6. **Which of the following is false?** *[nipu bhai mcq 34]*  
   (a) Address is the numeric value associated with a memory location.  
   (b) Two variables can have the same address.  
   (c) Address is bound to a variable by the compiler.  
   (d) Value of a variable can be an address.

   answer: c — Address is bound to a variable by the compiler.

7. **If p is pointer to an integer and t is a pointer to a character then size of (p) will be** *[nipu bhai mcq 58]*  
   (a) Same as that of sizeof (t)  
   (b) Greater than that of size of (t)  
   (c) Less than that of sizeof (t)  
   (d) None of the above.

   answer: a — Same as that of sizeof (t)

8. **Which of the following comments about arrays and pointers is/are true?** *[nipu bhai mcq 58]*  
   1. Both are exactly the same.
   2. Array is a constant pointer.
   3. Pointer is a one-dimensional array.
   4. Pointer is a dynamic array.

   (a) 1, 3 and 4  
   (b) 1, 2, and 3  
   (c) 2, 3 and 4  
   (d) 1, 2, 3 and 4

   answer: d — 1, 2, 3 and 4

9. **While sorting a set of names, representing the names as an array of pointers is preferable to representing the name as a two dimensional. array of characters, because** *[nipu bhai mcq 58]*  
   (a) Storage needed will be proportional to the size of the data  
   (b) Execution will be faster  
   (c) Swapping process becomes easier and faster  
   (d) All of the above

   answer: d — All of the above

10. **Consider the two declarations:** *[nipu bhai mcq 59]*  
   ```c
   void* voidptr;
   char* charPtr;
   ```
   Which of the following assignments are syntactically correct?

   (a) voidPtr = charPtr  
   (b) charPtr = voidPtr  
   (c) \*voidPtr = \*charPtr  
   (d) \*charPtr = voidPtr

   answer: a — voidPtr = charPtr

11. **The declaration int (\*p) [5]; means** *[nipu bhai mcq 59]*  
   (a) p is a one dimensional array of size 5, of pointers to integers  
   (b) p is a pointer to a 5 element integer array  
   (c) the same as int \*p[5]:  
   (d) None of the above

   answer: d — None of the above

12. **The possible output of printf("%d %d", ptr, ptr + 1); is** *[nipu bhai mcq 59]*  
   (a) 262 262  
   (b) 262 266  
   (c) 262 263  
   (d) 262 265

   answer: b — 262 266

13. **For the previous problem the function calls change (x); and change (ptr);** *[nipu bhai mcq 60]*  
   (a) Serves the same purpose  
   (b) The second call is illegal  
   (c) Both the calls are illegal  
   (d) None of the above

   answer: b — The second call is illegal

14. **Consider the declaration:** *[nipu bhai mcq 60]*  
   ```c
   char first (int (*) (char, float));
   int second (char, float);
   ```
   Which of the following function invocations is valid?

   (a) First (\*second);  
   (b) First (& second);  
   (c) First (second);  
   (d) None of these

   answer: c — First (second);

15. **A function q that accepts a pointer to a character as argument and returns a pointer to an array c integer can be declared as** *[nipu bhai mcq 61]*  
   (a) int(\*q(char\*))[ ]  
   (b) int \*q(char \*)[ ]  
   (c) int(\*q) (char \*)[ ]  
   (d) None of these

   answer: a — int(\*q(char\*))[ ]

16. **Consider the declaration:** *[nipu bhai mcq 61]*  
   ```c
   int a = 5, b= &a;
   ```
   The statement
   ```c
   printf("%d", a*b);
   ```
   prints

   (a) 25  
   (b) Garbage  
   (c) 5 \* address of b  
   (d) An error message

   answer: d — An error message

17. **In the previous question, printf("%d", a\*\*b); prints** *[nipu bhai mcq 61]*  
   (a) 25  
   (b) Garbage  
   (c) 0  
   (d) An error

   answer: a — 25

18. **a -> b is syntactically correct if** *[nipu bhai mcq 64]*  
   (a) a and b are structures  
   (b) a is a structure and b is a pointer to a structure  
   (c) a is a pointer to a structure and b is a structure  
   (d) a is a pointer to a structure in which b is a field

   answer: d — a is a pointer to a structure in which b is a field

19. **The following C declarations** *[nipu bhai mcq 67]*  
   ```c
   struct node {
       int i;
       float j;
   };
   struct node *s[10]; define s to be
   ```

   (a) An array, each element of which is a pointer to a structure of type node.  
   (b) A structure of 2 fields, each field being a pointer to an array of 10 elements.  
   (c) A structure of 3 fields: an integer, a float, and an array of 10 elements.  
   (d) An array, each element of which is a structure of type node.

   answer: a — An array, each element of which is a pointer to a structure of type node.

20. **The most appropriate matching for the following pairs:** *[nipu bhai mcq 67]*  
   | List-I | List-II |
   | :--- | :--- |
   | X. m = malloc(5); m = NULL; | 1. Using dangling pointers |
   | Y. free(n); n->value = 5; | 2. Using uninitialized pointers |
   | Z. char \*p, "p='a'; | 3. Lost memory |

   Codes:

   (a) X - 1 Y - 3 Z - 2  
   (b) X - 2 Y - 1 Z - 3  
   (c) X - 3 Y - 2 Z - 1  
   (d) X - 3 Y - 1 Z - 2

   answer: d — X - 3 Y - 1 Z - 2

21. **Heap allocation is required for languages** *[nipu bhai mcq 69]*  
   (a) That support recursion  
   (b) That support dynamic data structures  
   (c) That use dynamic scope rules  
   (d) None of the above

   answer: b — That support dynamic data structures

22. **Address stored in the pointer variable is of type-----** *[NPCBL-ET(Software)-2023 nipu bhai mcq 73]*  
   (a) Integer  
   (b) Float  
   (c) Character  
   (d) Double

   answer: a — Integer

23. **Consider the following program in C language:** *[nipu bhai mcq 77]*  
   ```c
   #include <stdio.h>
   main( )
   {
       int i;
       int *pi = &i;
       scanf("%d", pi);
       printf("%d\n", i + 5);
   }
   ```
   Which one of the following statements is TRUE?

   (a) Compilation fails  
   (b) Execution results in a run-time error.  
   (c) On execution, the value printed is 5 more than the address of variable i  
   (d) On execution, the value printed is 5 more than the integer value entered.

24. **The statements** *[nipu bhai mcq 80]*  
   ```c
   int **a;
   ```

   (a) is illegal  
   (b) is legal but meaningless  
   (c) is syntactically and semantically correct  
   (d) None of the above

25. **Consider the following declaration** *[nipu bhai mcq 80]*  
   ```c
   int a,b = & a,**c = &b,
   ```
   The following program fragment
   ```c
   a = 4;
   **c = 5;
   ```

   (a) Does not change the value of a  
   (b) Assigns address of c to a  
   (c) Assigns the value of b to at  
   (d) Assigns 5 to a

26. **Pointers are of** *[nipu bhai mcq 80]*  
   (a) Integer data type  
   (b) Character data type  
   (c) Unsigned integer data type  
   (d) None of these

27. **A pointer variable cannot be** *[nipu bhai mcq 80]*  
   (a) Passed to a function as argument  
   (b) Changed within a function  
   (c) Returned by a function  
   (d) Assigned an integer value

28. **What does the following C-statement declare?** *[nipu bhai mcq 86]*  
   ```c
   int (*f) (int *);
   ```

   (a) A function that takes an integer pointer as argument and returns an integer  
   (b) A function that takes an integer pointer as argument and returns an integer pointer  
   (c) A pointer to a function that takes an integer pointer as argument and returns an integer  
   (d) A function that takes an integer pointer as argument returns a function pointer

29. **How many number of pointer (\*) does C have against a pointer variable declaration?** *[nipu bhai mcq 87]*  
   (a) 7  
   (b) 127  
   (c) 255  
   (d) No limits

## Storage Classes & Scope (9)

1. **Which of the following is not a storage class specifier in C?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) auto  
   (B) register  
   (C) static  
   (D) extern  
   (E) volatile

   answer: E — volatile  
   explanation: The storage classes are auto, register, static and extern; volatile is a type qualifier that tells the compiler the value may change unexpectedly.

2. **In C, static storage class cannot be used with:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) Global variable  
   (B) Function parameter  
   (C) Function name  
   (D) Local variable

   answer: B — Function parameter  
   explanation: A parameter's lifetime is tied to the call, so it may only be auto or register; static is allowed on globals, locals and function names.

3. **Which of the following storage classes have global visibility in C/C++?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) Auto  
   (B) Extern  
   (C) Static  
   (D) Register

   answer: B — Extern  
   explanation: extern declares a name defined in another file, giving it external linkage and program-wide visibility; static restricts a global to its own file.

4. **The value of an automatic variable that is declared but not initialized will be** *[nipu bhai mcq 43]*  
   (a) 0  
   (b) -1  
   (c) Unpredictable  
   (d) None of these

   answer: c — Unpredictable

5. **If storage class is missing in the array definition, by default it will be taken to be** *[nipu bhai mcq 47]*  
   (a) Automatic  
   (b) External  
   (c) Static  
   (d) Either automatic or external depending on the place of occurrence

   answer: d — Either automatic or external depending on the place of occurrence

6. **Choose the false statements:** *[nipu bhai mcq 63]*  
   (a) During external variable definition, storage is set aside by the compiler.  
   (b) During external variable declaration, no storage is set aside by the compiler.  
   (c) The use of external variables may make debugging difficult.  
   (d) None of the above

   answer: d — None of the above

7. **If a global variable is of storage class static then** *[nipu bhai mcq 66]*  
   (a) The static declaration is unnecessary if the entire source code is in a single file  
   (b) The variable is recognized only in the file in which it is defined  
   (c) It results in a syntax error  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)

8. **Which of the following statements are correct?** *[nipu bhai mcq 67]*  
   (a) It is possible for a function to access variable that is local to another function.  
   (b) Two local variables may have the same name and scope of a local variable may be a single statement.  
   (c) The scope of a local variable should be a function.  
   (d) None of the above

   answer: b — Two local variables may have the same name and scope of a local variable may be a single statement.

9. **The storage class static can be used to** *[nipu bhai mcq 70]*  
   (a) Restrict the scope of an external identifier  
   (b) Preserve the exit value of variables  
   (c) Provide privacy to a set of functions  
   (d) All of the above

   answer: d — All of the above

## Recursion (7)

1. **When a function is called more than one time that is called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** This is known as function reusability or recursion or Idempotence

   answer: Recursion — a function that calls itself repeatedly (the source also notes function reusability)  
   explanation: When a function invokes itself directly or indirectly the technique is called recursion, and each call needs a base case to stop it.

2. **How many function calls will be performed to execute the following recursive function?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*
   ```c
   void function(int N) {
   if (N==0)
   return;
   function(N+1);
   }
   ```
   a) N  
   b) 2*N  
   c) Infinite  
   d) The answer can vary depending on the initial value of N

   answer: d — The answer can vary depending on the initial value of N  
   explanation: N=0 makes exactly one call, a negative N counts up to 0 and stops, but any positive N grows forever and overflows the stack.

3. **Consider the following recursive function fun (x,y) . What is the value of fun (4,3) ?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*
   ```c
   int fun (int x, int y) {
   if(x==0)
   return y;
   return fun (x-1, x+y)
   }
   ```
   A) 9  
   B) 10  
   C) 12  
   D) 13

   answer: D — 13  
   explanation: The chain is fun(4,3) → fun(3,7) → fun(2,10) → fun(1,12) → fun(0,13), and the base case returns y = 13.

4. **An algorithm that calls itself directly or indirectly is known as?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Sub Algorithm  
   B) Recursion  
   C) Polish Notation  
   D) Traversal algorithm

   answer: B — Recursion  
   explanation: Recursion is an algorithm calling itself, directly or through another function, on a smaller version of the problem.

5. **FORTRAN implementation do not permit recursion because** *[nipu bhai mcq 44]*  
   (a) They use static allocation for variables.  
   (b) They use dynamic allocation for variables.  
   (c) Stacks are not available on all machines  
   (d) It is not possible to implement recursion on all machines.

   answer: a — They use static allocation for variables.

6. **Consider the following C function definition:** *[nipu bhai mcq 44]*  
   ```c
   int Trial (int a, int b, int c)
   {
       if ((a > = b) && (c< b) return b;
       else if (a > b) return Trial (a, c, b);
       else return Trial (b, a, c);
   }
   ```
   The function Trial:

   (a) Finds the maximum of a, b and c  
   (b) Finds the minimum of a, b and c  
   (c) Finds the middle number of a, b and c  
   (d) None of the above

   answer: d — None of the above

7. **The following program:** *[nipu bhai mcq 70]*  
   ```c
   main()
       {printf("tim");
       main(); }
   ```

   (a) is illegal  
   (b) Keeps on printing tim  
   (c) Prints tim once  
   (d) None of these

   answer: b — Keeps on printing tim

## Flowcharts & Algorithms (1)

1. **In flowchart what does below represent?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
   ```
   +-------+
   |       |
   (       )
   |       |
   +-------+
   ```
   a. Document  
   b. Database  
   c. Terminal  
   d. Process

   answer: c — Terminal  
   explanation: The parentheses mark rounded left and right ends on a flat-topped box, which is the stadium shape used for the Terminal (start/stop) symbol; a process is a plain rectangle and a database is a cylinder. 
