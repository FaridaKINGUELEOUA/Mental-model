function countByType(arr) {
  const result = {};

  for (const item of arr) {
    result[item.type] = (result[item.type] || 0) + 1;
  }

  return result;
}