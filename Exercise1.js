function transformToObject(arr) {
  const result = {};

  for (const item of arr) {
    result[item.id] = item.name;
  }

  return result;
}