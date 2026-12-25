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
];
