const express = require("express");
const router = express.Router();

// Mock data
const users = [
    { id: 1, name: "Alice", role: "Admin" },
    { id: 2, name: "Bob", role: "Member" },
];

const communities = [
    { id: 1, name: "Developers Hub", members: [1, 2] },
];

// GET /communities/:id
router.get("/:id", (req, res) => {
    const community = communities.find(
        (c) => c.id === parseInt(req.params.id)
    );

    if (!community) {
        return res.status(404).json({
            error: "Community not found",
        });
    }

    const memberDetails = users.filter((user) =>
        community.members.includes(user.id)
    );

    res.json({
        ...community,
        members: memberDetails,
    });
});

module.exports = router;
