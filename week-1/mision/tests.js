export const tests = [
  {
    id: 1,
    description: "Caso básico",
    input: { nums: [2, 7, 11, 15], target: 9 },
    expected: [0, 1]
  },
  {
    id: 2,
    description: "Números en el medio del array",
    input: { nums: [3, 2, 4], target: 6 },
    expected: [1, 2]
  },
  {
    id: 3,
    description: "Mismo número dos veces",
    input: { nums: [3, 3], target: 6 },
    expected: [0, 1]
  },
  {
    id: 4,
    description: "Números negativos",
    input: { nums: [-1, -2, -3, -4, -5], target: -8 },
    expected: [2, 4]
  },
  {
    id: 5,
    description: "Array largo",
    input: { nums: [1, 5, 3, 7, 9, 2, 8, 4, 6, 10], target: 15 },
    expected: [4, 9]
  }
]

export function runTests(userFunction) {
  return tests.map(test => {
    try {
      const result = userFunction(test.input.nums, test.input.target)
      const passed =
        Array.isArray(result) &&
        result.length === 2 &&
        ((result[0] === test.expected[0] && result[1] === test.expected[1]) ||
         (result[0] === test.expected[1] && result[1] === test.expected[0]))
      return {
        id: test.id,
        description: test.description,
        passed,
        expected: test.expected,
        received: result
      }
    } catch (error) {
      return {
        id: test.id,
        description: test.description,
        passed: false,
        error: error.message
      }
    }
  })
}