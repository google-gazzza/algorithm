// [JS][6kyu] Command line parameters
// command-line-parameters
// https://www.codewars.com/kata/53689951c8a5ca91ac000566/train/javascript

const getItemValue = (item) => {
  if (Array.isArray(item)) {
    const arrLen = item.length
    if (!Array.isArray(item[0])) {
      if (arrLen === 1) {
        return item[0]
      } else if (arrLen === 2 && !Array.isArray(item[1])) {
        return item[0].length > 1 ? `--${item[0]} ${item[1]}` : `-${item[0]} ${item[1]}`
      }
    }
    return item.map((arrayItem) => getItemValue(arrayItem)).join(' ')
  }
  return item
}

const argsToString = (args) => args.map((item) => getItemValue(item)).join(' ')

argsToString(['foo'])
argsToString([['foo', 'bar']])
argsToString(['f']) === 'f'
argsToString([['f']]) === 'f'
argsToString([['foo', 'bar']]) === '--foo bar'
argsToString([['f', 'bar']]) === '-f bar'
argsToString([
  ['foo', 'bar'],
  ['baz', 'qux'],
]) === '--foo bar --baz qux'
argsToString([['foo'], 'bar', ['baz', 'qux'], ['xyzzy', 'a'], 'a', ['a'], ['a', 'plugh']]) === 'foo bar --baz qux --xyzzy a a a -a plugh'
argsToString([['---'], '---', ['---', '---'], ['-----', '-'], '-', ['-'], ['-', '-----']]) === '--- --- ----- --- ------- - - - -- -----'
