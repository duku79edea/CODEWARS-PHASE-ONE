function mergeArrays(a, b) {
  const results = []
  const maxLength = Math.max(a.length, b.length)
  for(let i = 0; i < maxLength; i++){
    if(i < a.length){
      results.push(a[i])
    }
    if(i < b.length){
      results.push(b[i])
    }
  }
  return results;
}