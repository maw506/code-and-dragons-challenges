export const tests = [
  {
    id: 1,
    description: "Palíndromo clásico con espacios y puntuación",
    input: { s: "A man, a plan, a canal: Panama" },
    expected: true
  },
  {
    id: 2,
    description: "No es palíndromo",
    input: { s: "race a car" },
    expected: false
  },
  {
    id: 3,
    description: "Solo espacios — válido",
    input: { s: " " },
    expected: true
  },
  {
    id: 4,
    description: "Solo letras simples",
    input: { s: "madam" },
    expected: true
  },
  {
    id: 5,
    description: "Con números",
    input: { s: "A1b2B1a" },
    expected: true
  },
  {
    id: 6,
    description: "Una letra",
    input: { s: "a" },
    expected: true
  }
]

export function runTests(userFunction) {
  return tests.map(test => {
    try {
      const result = userFunction(test.input.s)
      const passed = result === test.expected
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