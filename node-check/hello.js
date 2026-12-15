const sizes = ["small", "large", "medium", "tiny"];

for (let index = 0; index < sizes.length; index += 1) {
  if (sizes[index].length > 4) {
    sizes.splice(index, 1);
  }
}

console.log(sizes);