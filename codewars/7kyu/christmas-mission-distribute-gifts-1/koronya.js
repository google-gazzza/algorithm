// [JS][7kyu] Christmas mission: Distribute gifts #1
// christmas-mission-distribute-gifts-1
// https://www.codewars.com/kata/584ed874bbf24eb9490001e5/train/javascript

// const PRIME_ARR = [2, 3, 5, 7, 11, 13, 17, 19]

const getPrimeArr = (max) => {
  const isPrime = Array(max + 1).fill(true)
  isPrime[0] = isPrime[1] = false

  for (let i = 2; i * i <= max; i += 1) {
    if (isPrime[i]) {
      for (let j = i * i; j <= max; j += i) {
        isPrime[j] = false
      }
    }
  }

  return isPrime.reduce((acc, val, idx) => (val ? [...acc, idx] : acc), [])
}

const distributeGifts = (wishes) => {
  if (wishes.length === 0) {
    return 0
  }
  const maxWish = wishes.reduce((max, num) => Math.max(max, num), 0)
  const primes = getPrimeArr(Math.floor(Math.sqrt(maxWish)))
  const getGiftCount = (num) => {
    for (const prime of primes) {
      if (prime * prime > num) {
        break
      }
      if (num % prime === 0) {
        return num / prime
      }
    }
    return num
  }
  return wishes.reduce((total, num) => total + getGiftCount(num), 0)
}

distributeGifts([2, 4, 3, 5, 6, 7]) === 22
distributeGifts([10, 10, 40, 100]) === 80
distributeGifts([11, 22, 33]) === 33
