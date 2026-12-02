function mergeArrays(arr1, arr2) {
  const arr =  [...arr1, ...arr2];
  if(arr1.length === 0 && arr2.length === 0){
    return [];
  }
  return [... new Set(arr)].sort((a, b) => a - b)
}