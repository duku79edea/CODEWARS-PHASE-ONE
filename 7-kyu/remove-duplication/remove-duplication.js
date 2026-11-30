function removeDuplication(arr){
  const counts = new Map();
  for(const num of arr){
    counts.set(num, (counts.get(num) || 0) + 1);
  }
  
  return arr.filter((num) => counts.get(num) === 1);
}
​