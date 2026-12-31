// [JS][6kyu] Complete The Pattern #12
// complete-the-pattern-12
// https://www.codewars.com/kata/558ac25e552b51dbc60000c3/train/javascript

const getSpace = (n) => ' '.repeat(n)
const getNumber = (n) => n % 10

function pattern(n) {
  if (n < 1) {
    return ''
  }
  let endSpace = 0
  let centerSpace = 2 * n - 3
  const arr = []
  for (let i = 1; i < n; i += 1) {
    const number = getNumber(i)
    arr.push(`${getSpace(endSpace)}${number}${getSpace(centerSpace)}${number}${getSpace(endSpace)}`)
    centerSpace -= 2
    endSpace += 1
  }

  return `${arr.join('\n')}\n${getSpace(endSpace)}${getNumber(n)}${getSpace(endSpace)}\n${arr.reverse().join('\n')}`
}

pattern(3)
pattern(3) === '1   1\n 2 2 \n  3  \n 2 2 \n1   1'
pattern(5)
