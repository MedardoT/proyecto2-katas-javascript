const names = ["Peter", "Steve", "Tony", "Natasha", "Clint", "Logan", "Xabier", "Bruce", "Peggy", "Jessica", "Marc"];

function nameFinder(nameList, nameToFind) {
  const index = nameList.indexOf(nameToFind);
  return index !== -1 ? { exists: true, position: index } : false;
}

console.log(nameFinder(names, "Tony"));