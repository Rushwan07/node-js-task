const findCommonMembers = require("../utils/findCommonMembers");

test("common members exist", () => {
    expect(findCommonMembers([1, 2, 3], [2, 3])).toEqual([2, 3]);
});

test("no common members", () => {
    expect(findCommonMembers([1], [2])).toEqual([]);
});

test("empty arrays", () => {
    expect(findCommonMembers([], [])).toEqual([]);
});
