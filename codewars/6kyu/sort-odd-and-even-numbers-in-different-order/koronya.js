// [JS][6kyu] Sort odd and even numbers in different order
// sort-odd-and-even-numbers-in-different-order
// https://www.codewars.com/kata/5a1cb5406975987dd9000028/train/javascript

const sortArray = (array) => {
  const oddArr = []
  const evenArr = []
  array.map((num, index) => {
    if (num % 2 === 0) {
      evenArr.push({ num, index })
    } else {
      oddArr.push({ num, index })
    }
  })

  oddArr.sort((a, b) => a.num - b.num)
  const oddIndexArr = oddArr.map((item) => item.index).sort((a, b) => a - b)
  const aaa = oddArr.map((item, index) => ({ num: item.num, index: oddIndexArr[index] }))

  evenArr.sort((a, b) => b.num - a.num)
  const evenIndexArr = evenArr.map((item) => item.index).sort((a, b) => a - b)
  const bbb = evenArr.map((item, index) => ({ num: item.num, index: evenIndexArr[index] }))

  return [...aaa, ...bbb].sort((a, b) => a.index - b.index).map((item) => item.num)
}

// sortArray([5, 3, 2, 8, 1, 4])
// sortArray([5, 3, 2, 8, 1, 4, 11])
// sortArray([2, 22, 37, 11, 4, 1, 5, 0])
// sortArray([1, 111, 11, 11, 2, 1, 5, 0])
// sortArray([])
