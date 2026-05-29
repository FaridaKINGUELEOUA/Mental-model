function flattenAndUnique(arr) {
  const flat = arr.flat();
  const result = [];

  for (const num of flat) {
    if (!result.includes(num)) {
      result.push(num);
    }
  }

  return result.sort((a, b) => a - b);
}