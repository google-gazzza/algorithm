// [JS][7kyu] Robotic Tattoo Removal
// robotic-tattoo-removal
// https://www.codewars.com/kata/57658f3dedc6f7a751000e7b/train/javascript

const robot = (skinScan) => skinScan.map((row) => row.map((col) => (col === 'X' ? '*' : col)))
