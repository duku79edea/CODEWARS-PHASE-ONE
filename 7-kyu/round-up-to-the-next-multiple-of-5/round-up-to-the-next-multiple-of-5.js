function roundToNext5(n){
  if(n % 5 === 0){
    return n
  }else{
    return (Math.floor(n / 5) * 5) + 5
  }
}