// Add new problems to this list. Each test is [method call, expected answer].
const problems = [
  {
    name: "sumDouble",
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
    text: "Bugs (\u{1F41B} \u{1F41B} \u{1F41B}) must be counted everyday. They like to hang out in groups. Given a number of groups of bugs, and the amount of bugs in each group, return the total number of bugs. Unless it is not day time, then return 0, because all the bugs will be sleeping. ",
    starter: "public int countBugs(boolean isDay, int bugGroups, int bugsPerGroup) {\n  \n}",
    tests: [
      ['countBugs(false, 4, 5)', '0'],
      ['countBugs(true, 4, 5)', '20'],
      ['countBugs(true, 1, 100)', '100'],
      ['countBugs(true, 10, 1)', '10']
    ]
  }
];
