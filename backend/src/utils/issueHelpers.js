const isIssueOwner = (issue, user) => {
    if (!issue?.user || !user?._id) {
        return false;
    }

    return issue.user.toString() === user._id.toString();
};

const canManageIssue = (issue, user) => user?.role === "ADMIN" || isIssueOwner(issue, user);

const buildAddress = (body) => {
    const fullAddress = body.address?.fullAddress || body.location;

    return {
        fullAddress: fullAddress?.trim(),
        landmark: body.address?.landmark?.trim(),
        ward: body.address?.ward?.trim(),
        city: body.address?.city?.trim(),
        state: body.address?.state?.trim(),
        pincode: body.address?.pincode?.trim()
    };
};

const buildIssueUpdates = ({ title, description, nextAddress, status, category }) => {
    const updates = {};

    if (title !== undefined) updates.title = title.trim();
    if (description !== undefined) updates.description = description.trim();
    if (nextAddress !== undefined) {
        updates.location = nextAddress.fullAddress;
        updates.address = nextAddress;
    }
    if (status !== undefined) updates.status = status;
    if (category !== undefined) updates.category = category;

    return updates;
};

module.exports = {
    buildAddress,
    buildIssueUpdates,
    canManageIssue,
    isIssueOwner
};
