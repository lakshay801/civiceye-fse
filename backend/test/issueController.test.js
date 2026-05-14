const assert = require("node:assert/strict");
const test = require("node:test");

const {
    buildAddress,
    buildIssueUpdates,
    canManageIssue,
    isIssueOwner
} = require("../src/utils/issueHelpers");

test("buildAddress trims location fields", () => {
    assert.deepEqual(
        buildAddress({
            location: "  Market Road  ",
            address: {
                landmark: "  Bus stop  ",
                ward: "  12  "
            }
        }),
        {
            fullAddress: "Market Road",
            landmark: "Bus stop",
            ward: "12",
            city: undefined,
            state: undefined,
            pincode: undefined
        }
    );
});

test("issue management is limited to owner or admin", () => {
    const issue = { user: { toString: () => "user-1" } };

    assert.equal(isIssueOwner(issue, { _id: { toString: () => "user-1" } }), true);
    assert.equal(canManageIssue(issue, { _id: { toString: () => "user-2" }, role: "USER" }), false);
    assert.equal(canManageIssue(issue, { _id: { toString: () => "admin-1" }, role: "ADMIN" }), true);
});

test("buildIssueUpdates omits untouched fields", () => {
    assert.deepEqual(
        buildIssueUpdates({
            title: "  Broken light  ",
            description: undefined,
            nextAddress: { fullAddress: "Ward 4" },
            status: "Assigned",
            category: undefined
        }),
        {
            title: "Broken light",
            location: "Ward 4",
            address: { fullAddress: "Ward 4" },
            status: "Assigned"
        }
    );
});
