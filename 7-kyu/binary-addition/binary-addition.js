function addBinary(a,b) {
  let sum = a + b
  if(sum === 0) return "0"
  let binaryAdd = ''
  while(sum > 0){
    let rem = sum % 2
    binaryAdd = rem + binaryAdd
    sum = Math.floor(sum / 2)
  }
  return binaryAdd
}