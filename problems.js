// Add new problems to this list. Each test is [method call, expected answer].
const problems = [
  {
    name: "sumDouble",
    section: "Basic", level: "Easy",
    text: "Given two ints, return their sum. If they are the same, return double the sum.",
    starter: "public int sumDouble(int a, int b) {\n  \n}",
    tests: [
      ['sumDouble(1, 2)', '3'],
      ['sumDouble(3, 2)', '5'],
      ['sumDouble(2, 2)', '8'],
      ['sumDouble(-1, 0)', '-1']
    ]
  },
  {
    name: "helloName",
    section: "Basic", level: "Easy",
    text: "Given a name, return a greeting such as \"Hello Bob!\".",
    starter: "public String helloName(String name) {\n  \n}",
    tests: [
      ['helloName("Bob")', '"Hello Bob!"'],
      ['helloName("Alice")', '"Hello Alice!"'],
      ['helloName("")', '"Hello !"']
    ]
  }
    ,
  {
    name: "isEven",
    section: "Basic", level: "Easy",
    text: "Given an int, return true if it is even.",
    starter: "public boolean isEven(int n) {\n  \n}",
    tests: [
      ['isEven(4)', 'true'],
      ['isEven(7)', 'false'],
      ['isEven(0)', 'true']
    ]
  }
  ,
  {
    name: "isScienceWorking",
    section: "Logic", level: "Easy",
    text: "Monkeys use chemicals all the time to support banana farm growth. If the bananas are growing, the science is working. Unless the chemicals leak, then the science is not working. Return true if the science is working. ",
    starter: "public boolean isScienceWorking(boolean bananasGrowing, boolean chemicalsLeaking) {\n  \n}",
    tests: [
      ['isScienceWorking(true, true)', 'false'],
      ['isScienceWorking(true, false)', 'true'],
      ['isScienceWorking(false, true)', 'false'],
      ['isScienceWorking(false, false)', 'false']
    ]
  }
  ,
  {
    name: "countBugs",
    section: "Logic", level: "Easy",
    text: "Bugs (\u{1F41B} \u{1F41B} \u{1F41B}) must be counted everyday. They like to hang out in groups. Given a number of groups of bugs, and the amount of bugs in each group, return the total number of bugs. Unless it is not day time, then return 0, because all the bugs will be sleeping. ",
    starter: "public int countBugs(boolean isDay, int bugGroups, int bugsPerGroup) {\n  \n}",
    tests: [
      ['countBugs(false, 4, 5)', '0'],
      ['countBugs(true, 4, 5)', '20'],
      ['countBugs(true, 1, 100)', '100'],
      ['countBugs(true, 10, 1)', '10']
    ]
  },
  {
    name: "isLeapYear",
    section: "Logic", level: "Hard",
    text: "Return true if the year is a leap year. Leap years divide by 4, except centuries, unless they divide by 400.",
    starter: "public boolean isLeapYear(int year) {\n  \n}",
    tests: [
      ['isLeapYear(2024)', 'true'],
      ['isLeapYear(2023)', 'false'],
      ['isLeapYear(1900)', 'false'],
      ['isLeapYear(2000)', 'true']
    ]
  },
  {
    name: "firstNum",
    section: "Array", level: "Easy",
    text: "Given an array with at least one int, return the first one.",
    starter: "public int firstNum(int[] nums) {\n  \n}",
    tests: [
      ['firstNum(new int[]{7, 2})', '7'],
      ['firstNum(new int[]{3})', '3']
    ]
  },
  {
    name: "countEvens",
    section: "Array", level: "Medium",
    text: "Return how many even numbers are in the array.",
    starter: "public int countEvens(int[] nums) {\n  \n}",
    tests: [
      ['countEvens(new int[]{2, 1, 4})', '2'],
      ['countEvens(new int[]{1, 3})', '0'],
      ['countEvens(new int[]{})', '0']
    ]
  },
  {
    name: "reverseArray",
    section: "Array", level: "Hard",
    text: "Return a new array with the numbers in reverse order.",
    starter: "public int[] reverseArray(int[] nums) {\n  \n}",
    tests: [
      ['reverseArray(new int[]{1, 2, 3})', 'new int[]{3, 2, 1}'],
      ['reverseArray(new int[]{5})', 'new int[]{5}'],
      ['reverseArray(new int[]{})', 'new int[]{}']
    ]
  },
  {
    name: "ageLoop",
    section: "Loops", level: "Easy",
    text: "Make a for loop that increments a new int variable n times, where the final return value is the age of a newborn after n years.",
    starter: "public int ageLoop(int n) {\n  int age = 0;  \n  \n}",
    tests: [
      ['ageLoop(10)', '10'],
      ['ageLoop(58)', '58'],
      ['ageLoop(0)', '0'],
      ['ageLoop(1000)', '1000']
    ]
  },
  {
    name: "sumTo",
    section: "Loops", level: "Easy",
    text: "Return the sum of the whole numbers from 1 to n. n is 0 or more.",
    starter: "public int sumTo(int n) {\n  \n}",
    tests: [
      ['sumTo(3)', '6'],
      ['sumTo(10)', '55'],
      ['sumTo(0)', '0']
    ]
  },
  {
    name: "factorial",
    section: "Loops", level: "Medium",
    text: "Return n factorial. n is from 0 to 10.",
    starter: "public int factorial(int n) {\n  \n}",
    tests: [
      ['factorial(4)', '24'],
      ['factorial(1)', '1'],
      ['factorial(0)', '1']
    ]
  },
  {
    name: "countPrimes",
    section: "Loops", level: "Hard",
    text: "Return how many prime numbers are from 2 to n.",
    starter: "public int countPrimes(int n) {\n  \n}",
    tests: [
      ['countPrimes(10)', '4'],
      ['countPrimes(2)', '1'],
      ['countPrimes(1)', '0'],
      ['countPrimes(30)', '10']
    ]
  }
];
