class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

// Helper: construir árbol desde array (formato LeetCode)
function buildTree(arr) {
  if (!arr || arr.length === 0) return null
  const root = new TreeNode(arr[0])
  const queue = [root]
  let i = 1
  while (queue.length > 0 && i < arr.length) {
    const node = queue.shift()
    if (i < arr.length && arr[i] !== null) {
      node.left = new TreeNode(arr[i])
      queue.push(node.left)
    }
    i++
    if (i < arr.length && arr[i] !== null) {
      node.right = new TreeNode(arr[i])
      queue.push(node.right)
    }
    i++
  }
  return root
}

export const tests = [
  {
    id: 1,
    description: "Árbol de 5 nodos",
    input: { tree: [1, 2, 3, 4, 5] },
    expected: 3
  },
  {
    id: 2,
    description: "Árbol de 2 nodos",
    input: { tree: [1, 2] },
    expected: 1
  },
  {
    id: 3,
    description: "Solo raíz",
    input: { tree: [1] },
    expected: 0
  },
  {
    id: 4,
    description: "Árbol lineal (lista enlazada)",
    input: { tree: [1, 2, null, 3, null, 4] },
    expected: 3
  },
  {
    id: 5,
    description: "Árbol balanceado profundo",
    input: { tree: [1, 2, 3, 4, 5, 6, 7] },
    expected: 4
  }
]

export function runTests(userFunction) {
  return tests.map(test => {
    try {
      const root = buildTree(test.input.tree)
      const result = userFunction(root)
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