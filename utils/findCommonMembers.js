function findCommonMembers(arr1, arr2) {
    return arr1.filter((id) => arr2.includes(id));
}

module.exports = findCommonMembers;
