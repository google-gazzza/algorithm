// [JS][6kyu] Walk-up Stairs
// walk-up-stairs
// https://www.codewars.com/kata/566c3f5b9de85fdd0e000026/train/javascript

const getItem = (n, max) => {
  const arr = Array.from({ length: n }).map((_, index) => (index + 1 > 9 ? (index + 1) % 10 : index + 1))
  return [...arr, ...arr.reverse()].join(' ').padStart(max, ' ')
}

const stairs = (n) => {
  const maxLength = n * 4 - 1
  return Array.from({ length: n })
    .map((_, index) => getItem(index + 1, maxLength))
    .join('\n')
}

// stairs(3) === '        1 1\n    1 2 2 1\n1 2 3 3 2 1'
// prettier-ignore
// stairs(7) ==="                        1 1\n                    1 2 2 1\n                1 2 3 3 2 1\n            1 2 3 4 4 3 2 1\n        1 2 3 4 5 5 4 3 2 1\n    1 2 3 4 5 6 6 5 4 3 2 1\n1 2 3 4 5 6 7 7 6 5 4 3 2 1"
